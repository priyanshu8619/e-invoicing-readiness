import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReport } from "../api/api";
import CoveragePanel from "../components/CoveragePanel";
import ScoreBars from "../components/ScoreBars";
import RuleFindings from "../components/RuleFindings";

const ReportSharePage = () => {
  const { id } = useParams();
  const [report, setReport] = useState(null);

  useEffect(() => {
    getReport(id).then((res) => setReport(res.data));
  }, [id]);

  if (!report) return <p>Loading report...</p>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold">Shared Report {report.reportId}</h2>
      <ScoreBars scores={report.scores} />
      <CoveragePanel coverage={report.coverage} />
      <RuleFindings findings={report.ruleFindings} />
    </div>
  );
};

export default ReportSharePage;
