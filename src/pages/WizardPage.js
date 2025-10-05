import React, { useState } from "react";
import Step1Context from "../components/Wizard/Step1Context";
import Step2Upload from "../components/Wizard/Step2Upload";
import Step3Results from "../components/Wizard/Step3Results";

const WizardPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    erp: "",
    country: "",
    webhooks: false,
    sandbox_env: false,
    retries: false,
  });
  const [uploadId, setUploadId] = useState(null);

  return (
    <div className="max-w-3xl mx-auto">
      {step === 1 && (
        <Step1Context formData={formData} setFormData={setFormData} nextStep={() => setStep(2)} />
      )}
      {step === 2 && (
  <Step2Upload
    onUploaded={(id) => {
      setUploadId(id);   // save the uploadId
      setStep(3);        // go to step 3
    }}
  />
)}

      {step === 3 && <Step3Results formData={formData} uploadId={uploadId} />}
    </div>
  );
};

export default WizardPage;
