import React, { useEffect, useState } from "react";
import { analyzeUpload, getReport } from "../../api/api";
import CoveragePanel from "../CoveragePanel";
import ScoreBars from "../ScoreBars";
import RuleFindings from "../RuleFindings";

const Step3Results = ({ formData, uploadId }) => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      const res = await analyzeUpload({
        uploadId,
        questionnaire: {
          webhooks: formData.webhooks,
          sandbox_env: formData.sandbox_env,
          retries: formData.retries,
        },
      });
      setReport(res.data);
    };
    fetchAnalysis();
  }, [uploadId]);

  if (!report) return <p>Analyzing...</p>;

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-semibold">Step 3: Results</h2>
      <ScoreBars scores={report.scores} />
      <CoveragePanel coverage={report.coverage} />
      <RuleFindings findings={report.ruleFindings} />

      <div className="flex gap-4">
        <button
          onClick={() => {
            const blob = new Blob([JSON.stringify(report, null, 2)], {
              type: "application/json",
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "report.json";
            a.click();
          }}
          className="bg-gray-700 text-white px-4 py-2 rounded"
        >
          Download JSON
        </button>

        <button
          onClick={() => navigator.clipboard.writeText(window.location.origin + "/report/" + report.reportId)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Copy Shareable Link
        </button>
      </div>
    </div>
  );
};

export default Step3Results;
