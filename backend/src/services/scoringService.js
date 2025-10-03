const { getByPath, isISODate, isNumber } = require('../utils/helpers');
const schema = require('../utils/schema');

const allowedCurrencies = ['AED','SAR','MYR','USD'];

function checkTotalsBalance(row) {
  // invoice.total_excl_vat + invoice.vat_amount == invoice.total_incl_vat (±0.01)
  const a = Number(getByPath(row, 'invoice.total_excl_vat'));
  const b = Number(getByPath(row, 'invoice.vat_amount'));
  const c = Number(getByPath(row, 'invoice.total_incl_vat'));
  if (![a,b,c].every(n => !isNaN(n))) return { ok: false, reason: 'missing or non-numeric totals' };
  const eq = Math.abs((a + b) - c) <= 0.01;
  return { ok: eq, expected: a + b, got: c };
}

function checkLineMath(row) {
  // If lines exists
  const lines = getByPath(row, 'lines') || [];
  for (let i=0;i<lines.length;i++){
    const line = lines[i];
    const qty = Number(line.qty);
    const price = Number(line.unit_price);
    const lineTotal = Number(line.line_total);
    if ([qty,price,lineTotal].some(x => isNaN(x))) {
      return { ok: false, exampleLine: i+1, reason: 'non-numeric line values' };
    }
    if (Math.abs((qty * price) - lineTotal) > 0.01) {
      return { ok: false, exampleLine: i+1, expected: qty * price, got: lineTotal };
    }
  }
  return { ok: true };
}

function checkDateIso(row) {
  const d = getByPath(row, 'invoice.issue_date');
  return { ok: isISODate(d), value: d };
}

function checkCurrencyAllowed(row) {
  const c = getByPath(row, 'invoice.currency');
  return { ok: allowedCurrencies.includes(c), value: c };
}

function checkTrnPresent(row) {
  const b = getByPath(row, 'buyer.trn');
  const s = getByPath(row, 'seller.trn');
  return { ok: !!(b && b.toString().trim()) && !!(s && s.toString().trim()), buyer: b, seller: s };
}

function runAllRules(rows) {
  // run through rows; compute failures summary and fraction passed
  const totalsBalanceFailures = [];
  const lineMathFailures = [];
  const dateIsoFailures = [];
  const currencyFailures = [];
  const trnFailures = [];

  for (let i=0;i<rows.length;i++){
    const r = rows[i];
    const tb = checkTotalsBalance(r);
    if (!tb.ok) totalsBalanceFailures.push({ row: i+1, ...tb });

    const lm = checkLineMath(r);
    if (!lm.ok) lineMathFailures.push({ row: i+1, ...lm });

    const di = checkDateIso(r);
    if (!di.ok) dateIsoFailures.push({ row: i+1, ...di });

    const cu = checkCurrencyAllowed(r);
    if (!cu.ok) currencyFailures.push({ row: i+1, ...cu });

    const tr = checkTrnPresent(r);
    if (!tr.ok) trnFailures.push({ row: i+1, ...tr });
  }

  // create ruleFindings with ok = true if no failures
  const ruleFindings = [
    { rule: 'TOTALS_BALANCE', ok: totalsBalanceFailures.length === 0, failures: totalsBalanceFailures.slice(0,3) },
    { rule: 'LINE_MATH', ok: lineMathFailures.length === 0, failures: lineMathFailures.slice(0,3) },
    { rule: 'DATE_ISO', ok: dateIsoFailures.length === 0, failures: dateIsoFailures.slice(0,3) },
    { rule: 'CURRENCY_ALLOWED', ok: currencyFailures.length === 0, failures: currencyFailures.slice(0,3) },
    { rule: 'TRN_PRESENT', ok: trnFailures.length === 0, failures: trnFailures.slice(0,3) }
  ];

  // compute rules score (equal-weighted across 5 checks)
  const rulesPassed = ruleFindings.filter(r => r.ok).length;
  const rulesScore = Math.round((rulesPassed / ruleFindings.length) * 100);

  return { ruleFindings, rulesScore };
}

function computeScores(rowsParsedCount, mappingResult, ruleResults, questionnaire = {}) {
  // Data (25%) — share of rows parsed (we'll treat full parse as 100 if >0)
  const dataScore = rowsParsedCount > 0 ? 100 : 0;

  // Coverage (35%) — matched required fields vs GETS (weight header/seller/buyer higher)
  const totalRequired = schema.fields.filter(f => f.required).length;
  const matchedCount = mappingResult.matched.length;
  const closeCount = mappingResult.close.length;
  // For coverage, count matched as 1, close as 0.6
  const coverageRatio = (matchedCount + 0.6 * closeCount) / totalRequired;
  const coverageScore = Math.round(Math.max(0, Math.min(1, coverageRatio)) * 100);

  // Rules (30%) use ruleResults.rulesScore
  const rulesScore = ruleResults.rulesScore; // 0-100

  // Posture (10%) from questionnaire (webhooks, sandbox_env, retries) -> scale to 0-100
  const postureFactors = ['webhooks','sandbox_env','retries'];
  let posturePoints = 0;
  postureFactors.forEach(k => { if (questionnaire[k]) posturePoints += 1; });
  const postureScore = Math.round((posturePoints / postureFactors.length) * 100);

  // Weighted sum: Data(25) + Coverage(35) + Rules(30) + Posture(10)
  const overall = Math.round(
    dataScore * 0.25 +
    coverageScore * 0.35 +
    rulesScore * 0.30 +
    postureScore * 0.10
  );

  return {
    scores: {
      data: dataScore,
      coverage: coverageScore,
      rules: rulesScore,
      posture: postureScore,
      overall
    }
  };
}

module.exports = {
  runAllRules,
  computeScores
};
