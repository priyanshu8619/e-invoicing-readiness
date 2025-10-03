import React from "react";

const TablePreview = ({ data }) => {
  if (!data || data.length === 0) return <p>No preview available</p>;

  const headers = Object.keys(data[0]);

  return (
    <div className="overflow-x-auto mt-4">
      <table className="table-auto border-collapse border border-gray-400 w-full">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} className="border px-2 py-1 bg-gray-100">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              {headers.map((h) => (
                <td key={h} className="border px-2 py-1 text-sm">
                  {row[h]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TablePreview;
