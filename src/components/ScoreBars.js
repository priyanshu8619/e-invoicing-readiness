import React from "react";

const ScoreBars = ({ scores }) => {
  const keys = Object.keys(scores);
  return (
    <div className="space-y-2">
      {keys.map((k) => (
        <div key={k}>
          <span className="font-medium">{k.toUpperCase()}:</span>
          <div className="w-full bg-gray-200 h-4 rounded">
            <div
              className="bg-green-500 h-4 rounded"
              style={{ width: `${scores[k]}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScoreBars;
