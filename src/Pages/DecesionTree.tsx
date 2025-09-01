import { useState } from "react";
import { DecisionTreeClassifier } from "ml-cart";

interface Encoders {
  [key: string]: { [key: string]: number };
}

const headers = [
  "Age",
  "Race",
  "Marital Status",
  "T Stage",
  "N Stage",
  "6th Stage",
  "differentiate",
  "Grade",
  "A Stage",
  "Tumor Size",
  "Estrogen Status",
  "Progesterone Status",
  "Regional Node Examined",
  "Reginol Node Positive",
  "Survival Months",
  "Status"
];

const DecesionTree = ()=> {
  const [prediction, setPrediction] = useState<string>("");

  // Encode sample just like in your Node code
  function encodeSample(
  sampleRaw: (string | number)[],
  headers: string[],
  encoders: Encoders
): number[] {
  return sampleRaw.map((val, i) => {
    const header = headers[i];
    if (encoders[header] && typeof val === "string") {
      return encoders[header][val] !== undefined ? encoders[header][val] : 0;
    }
    return val as number; // ✅ cast because after encoding it's guaranteed number
  });
}


  async function handlePredict() {
    // Load model + encoders
    const modelRes = await fetch("/models/dTree/model.json");
    const modelJson = await modelRes.json();

    const encRes = await fetch("/models/dTree/encoders.json");
    const encoders: Encoders = await encRes.json();

    // Load decision tree
    const clf = DecisionTreeClassifier.load(modelJson);

    // Example input (like your Node code)
    const newSampleRaw: (string | number)[] = [
      30, "White", "Single", "T2", "N3", "IIIC",
      "Moderately differentiated", 2, "Regional", 60,
      "Positive", "Positive", 30, 21, 51
    ];

    // Encode
    const encodedSample = encodeSample(newSampleRaw, headers, encoders);

    // Predict
    const predictionResult = clf.predict([encodedSample]);

    // Decode back to label
    const statusInverseEncoder = Object.entries(encoders["Status"]).reduce(
      (obj: { [key: number]: string }, [key, val]) => {
        obj[val] = key;
        return obj;
      },
      {}
    );

    setPrediction(statusInverseEncoder[predictionResult[0]]);
  }

  return (
    <div>
      <button onClick={handlePredict}>Predict</button>

      {prediction && (
        <p>
          Predicted Status: {prediction}
        </p>
      )}
    </div>
  );
}
export default DecesionTree;