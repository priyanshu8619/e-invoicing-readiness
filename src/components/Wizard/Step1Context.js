import React from "react";

const Step1Context = ({ formData, setFormData, nextStep }) => {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-semibold">Step 1: Context</h2>

      <div>
        <label className="block font-medium">ERP System</label>
        <input
          type="text"
          value={formData.erp}
          onChange={(e) => setFormData({ ...formData, erp: e.target.value })}
          className="border rounded p-2 w-full"
          placeholder="e.g., SAP"
        />
      </div>

      <div>
        <label className="block font-medium">Country</label>
        <select
          value={formData.country}
          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
          className="border rounded p-2 w-full"
        >
          <option value="">Select Country</option>
          <option value="UAE">UAE</option>
          <option value="KSA">KSA</option>
          <option value="MY">Malaysia</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="font-medium">Questionnaire</label>
        <div className="flex gap-4">
          <label>
            <input
              type="checkbox"
              checked={formData.webhooks}
              onChange={(e) => setFormData({ ...formData, webhooks: e.target.checked })}
            />{" "}
            Webhooks
          </label>
          <label>
            <input
              type="checkbox"
              checked={formData.sandbox_env}
              onChange={(e) => setFormData({ ...formData, sandbox_env: e.target.checked })}
            />{" "}
            Sandbox Env
          </label>
          <label>
            <input
              type="checkbox"
              checked={formData.retries}
              onChange={(e) => setFormData({ ...formData, retries: e.target.checked })}
            />{" "}
            Retries
          </label>
        </div>
      </div>

      <button
        onClick={nextStep}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Next →
      </button>
    </div>
  );
};

export default Step1Context;
