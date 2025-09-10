import './models.css';
import { useEffect, useState } from "react";
import { RandomForestClassifier } from "ml-random-forest";

const RandomForest = ()=> {
  const [rf, setRf] = useState<RandomForestClassifier | null>(null);
  const [encoders, setEncoders] = useState<Record<string, any> | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    dependents:3,
    education:"Not Graduate",
    selfEmployed:"Yes",
    incomeAnnum:2800000,
    loanAmount:9600000,
    loanTerm:16,
    cibilScore:611,
    rav:6400000,
    cav:9600000,
    lav:14600000,
    bav:4300000
  });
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

  const predict = (sample:(string|number)[]) => {
    if (!rf || !encoders) {
      alert("Model not loaded yet!");
      return;
    }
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
    const sampleEncoded = sample.map((val, i) => {
      const header = filteredHeaders[i];
      if (encoders[header] && typeof val === "string"){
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
  const dependents = [0,1,2,3,4,5];

  const inputChange = (e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>)=>{
    const {name, value} = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "dependents" || name === "education" || name === "selfEmployed" ? value : parseFloat(value)
    }))
  }

  const formSubmit = (e:React.FormEvent)=>{
    e.preventDefault();
    const dataArray = Object.values(formData);
    predict(dataArray)
  }

  return (
    <div className="model_main">
      <h1>Random Forest</h1>
      <div className="model_controller">
          <div className="model_left">
            <form onSubmit={formSubmit}>
              <div className="form_controller">
                <div className='form_separation'>
                  <label>No_of_dependents</label>
                  <select name="dependents" value={formData.dependents} onChange={inputChange}>
                    {dependents.map((elem)=>{
                      return <option value={elem}>{elem}</option>
                    })}
                  </select>
                </div>
                <div className='form_separation'>
                  <label>Education</label>
                  <select name="education" value={formData.education} onChange={inputChange}>
                    <option value="Graduate">Graduate</option>
                    <option value="Not Graduate">Not Graduate</option>
                  </select>
                </div>
                <div className='form_separation'>
                  <label>Self Employed</label>
                  <select name="selfEmployed" value={formData.selfEmployed} onChange={inputChange}>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div className="form_separation">
                  <label>Income Annum</label>
                  <input type="number" name="incomeAnnum" value={formData.incomeAnnum} onChange={inputChange} placeholder="Income Annum" />
                </div>
                <div className="form_separation">
                  <label>Loan Amount</label>
                  <input type="number" name="loanAmount" value={formData.loanAmount} onChange={inputChange} placeholder="Loan Amount" />
                </div>
                <div className="form_separation">
                  <label>Loan Term</label>
                  <input type="number" name="loanTerm" value={formData.loanTerm} onChange={inputChange} placeholder="Loan Term" />
                </div>
                <div className="form_separation">
                  <label>Cibil Score</label>
                  <input type="number" name="cibilScore" value={formData.cibilScore} onChange={inputChange} placeholder="Cibil Score" />
                </div>
                <div className="form_separation">
                  <label>Residential_assets_value</label>
                  <input type="number" name="rav" value={formData.rav} onChange={inputChange} placeholder="residential_assets_value" />
                </div>
                <div className="form_separation">
                  <label>Commercial_assets_value</label>
                  <input type="number" name="cav" value={formData.cav} onChange={inputChange} placeholder="commercial_assets_value" />
                </div>
                <div className="form_separation">
                  <label>Luxury_assets_value</label>
                  <input type="number" name="lav" value={formData.lav} onChange={inputChange} placeholder="luxury_assets_value" />
                </div>
                <div className="form_separation">
                  <label>Bank_asset_value</label>
                  <input type="number" name="bav" value={formData.bav} onChange={inputChange} placeholder="bank_asset_value" />
                </div>
                <div className="form_separation" style={{gridColumn:"2"}}>
                  <button type="submit">Predict</button>
                </div>
              </div>
            </form>
            {prediction && (<p className="para">Predicted Loan Status: {prediction}</p>)}
          </div>
          <div className="model_right">
            <h2>What is Random Forest?</h2>
            <p>Random Forest is an ensemble learning algorithm that combines multiple decision trees.</p>
            <p>Each tree makes predictions, and the forest takes a majority vote (classification) or average (regression).</p>
            <p>It reduces overfitting and improves accuracy compared to a single decision tree.</p>
            <h2>Why Do We Need Decesion Tree?</h2>
            <div className="list_items">
                <ul>
                <li>Handles high-dimensional data effectively.</li>
                <li>Works well with both classification and regression tasks.</li>
                <li>Less prone to overfitting than a single decision tree.</li>
                <li>Provides feature importance to identify which features contribute most to predictions.</li>
                <li>Robust to missing values and outliers.</li>
                </ul>
            </div>
            <h2>How I Trained This Model</h2>
            <div>
                <ul>
                <li>Collected and preprocessed labeled data (features + target).</li>
                <li>Used TensorFlow.js (or sklearn in Python normally) to train multiple decision trees on random subsets of data.</li>
                <li>Each tree learned patterns from different samples and feature subsets.</li>
                <li>Saved the trained model as .json + weight files.</li>
                <li>Imported it into the React.js frontend to make predictions based on user inputs.</li>
                </ul>
            </div>
          </div>
      </div>
    </div>
  );
}

export default RandomForest;
