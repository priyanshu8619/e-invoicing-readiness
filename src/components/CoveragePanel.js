import React from "react";

const CoveragePanel = ({ coverage }) => (
  <div>
    <h3 className="font-semibold">Coverage</h3>
    <p>Matched: {coverage.matched.join(", ")}</p>
    <p>Close: {coverage.close.map((c) => c.target + " ← " + c.candidate).join(", ")}</p>
    <p>Missing: {coverage.missing.join(", ")}</p>
  </div>
);

export default CoveragePanel;
