// src/App.tsx
import { useEffect, useState } from "react";
import { RandomForestClassifier } from "ml-random-forest";

const RandomForest = ()=> {
  const [rf, setRf] = useState<RandomForestClassifier | null>(null);
  const [encoders, setEncoders] = useState<Record<string, any> | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Load model + encoders on mount
  useEffect(() => {
    async function loadModel() {
      const [modelRes, encRes] = await Promise.all([
        fetch("/models/rForest/model.json").then((res) => res.json()),
        fetch("/models/rForest/encoders.json").then((res) => res.json()),
      ]);
      setRf(RandomForestClassifier.load(modelRes));
      setEncoders(encRes);
    }
    loadModel();
  }, []);

  const handlePredict = () => {
    if (!rf || !encoders) {
      alert("Model not loaded yet!");
      return;
    }

    // Hardcoded test values in the same order as training
    const newSample: (string | number)[] = [
      3, "Not Graduate", "Yes",
      2800000, 9600000, 16, 611,
      6400000, 9600000, 14600000, 4300000
    ];

    const filteredHeaders = [
      "no_of_dependents",
      "education",
      "self_employed",
      "income_annum",
      "loan_amount",
      "loan_term",
      "cibil_score",
      "residential_assets_value",
      "commercial_assets_value",
      "luxury_assets_value",
      "bank_asset_value"
    ];

    // Encode input
    const sampleEncoded = newSample.map((val, i) => {
      const header = filteredHeaders[i];
      if (encoders[header] && typeof val === "string") {
        return encoders[header][val] !== undefined ? encoders[header][val] : 0;
      }
      return Number(val);
    });

    const result = rf.predict([sampleEncoded]);

    // Decode back to label
    const statusLabels: Record<number, string> = {};
    Object.entries(encoders["loan_status"]).forEach(([key, val]) => {
      statusLabels[val as number] = key;
    });

    setPrediction(statusLabels[result[0]]);
  };

  return (
    <div>
      <h1>Loan Prediction</h1>
      <button onClick={handlePredict}>
        Predict
      </button>
      {prediction && (
        <h2>Predicted Loan Status: {prediction}</h2>
      )}
    </div>
  );
}

export default RandomForest;
