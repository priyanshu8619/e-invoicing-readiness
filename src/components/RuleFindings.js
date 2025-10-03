import React from "react";

const RuleFindings = ({ findings }) => (
  <div>
    <h3 className="font-semibold">Rule Findings</h3>
    <ul className="list-disc pl-5">
      {findings.map((f, i) => (
        <li key={i} className={f.ok ? "text-green-600" : "text-red-600"}>
          {f.rule}: {f.ok ? "Pass ✅" : "Fail ❌"}
          {f.exampleLine && ` (Line ${f.exampleLine})`}
          {f.value && ` (Value: ${f.value})`}
        </li>
      ))}
    </ul>
  </div>
);

export default RuleFindings;
