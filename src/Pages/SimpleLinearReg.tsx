import './slr.css';
import { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import axios from "axios";

interface Normalization {
  min: number;
  max: number;
}

const SimpleLinearReg = ()=> {
  const [model, setModel] = useState<tf.LayersModel | null>(null);
  const [normalization, setNormalization] = useState<Normalization | null>(null);
  const [expYear, setExpYear] = useState<string>("");
  const [prediction, setPrediction] = useState<number | null>(null);
  const [lastInput, setLastInput] = useState<number | null>(null);


  useEffect(() => {
    const loadModel = async () => {
      const regModel = await tf.loadLayersModel("/models/simpleReg/model.json");
      setModel(regModel);
      const normalizeRes = await axios.get("/models/simpleReg/normalization.json");
      setNormalization(normalizeRes.data);
    };
    loadModel();
  }, []);

  const predict = async () => {
    if (!model || !normalization) {
      alert("Model not loaded");
      return;
    }

    const inputVal = parseFloat(expYear);
    if (isNaN(inputVal) || inputVal<=0 ) {
      alert("Please enter a valid number");
      return;
    }else if(inputVal > 60){
      alert("60+ years of work isn't possible");
      return;
    }
    const normalize_val = (inputVal - normalization.min) / (normalization.max - normalization.min);

    // Prediction here
    const inputTensor = tf.tensor2d([normalize_val], [1, 1]);
    const outputTensor = model.predict(inputTensor) as tf.Tensor;
    const outputData = await outputTensor.data();

    setPrediction(outputData[0]);

    setLastInput(inputVal);
    setExpYear('');
    inputTensor.dispose();
    outputTensor.dispose();
  };

  return (
    <div className="slr_main">
      <h1>Simple Linear Regression</h1>
      <div className="slr_controller">
        <div className="slr_left">
          <h2>Years of Experience vs Salary</h2>
          <input
            type="number"
            value={expYear}
            onChange={(e) => setExpYear(e.target.value)}
            placeholder="Enter Years of Experience"
          /><br/>
          <button onClick={predict}>Predict Salary</button>
          {prediction !== null && <p>Predicted Salary of {lastInput} years is : {prediction.toFixed(2)} rupees/month</p>}
        </div>

        <div className="slr_right">
          <h2>What is Simple Linear Regression?</h2>
          <p>Linear Regression is one of the simplest machine learning algorithms.</p>
          <p>It helps us find a relationship between input (X) and output (Y) by fitting a straight line.</p>
          <div className="list_items">
            <ul>
              <li>Predicts continuous values.</li>
              <li>Example: Predicting house prices from square footage, or sales from advertising spend.</li>
              <li>Formula : y=m×x+b, where m = slope and b = intercept.</li>
            </ul>
          </div>
          <h2>Why Do We Need Simple Linear Regression?</h2>
          <div className="list_items">
            <ul>
              <li>To make predictions from past data.</li>
              <li>Easy to understand and interpret.</li>
              <li>Works well for trend analysis and forecasting.</li>
              <li>Forms the foundation of advanced ML models.</li>
            </ul>
          </div>
          <h2>How I Trained This Model</h2>
          <div>
            <ul>
              <li>Collected a small dataset of (X, Y) pairs.</li>
              <li>Used TensorFlow.js with Node.js to train the model.</li>
              <li>The model learned to minimize Mean Squared Error (MSE) between predictions and actual values.</li>
              <li>Saved the trained model as .json + weight files.</li>
              <li>Imported it into React.js frontend for predictions.</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SimpleLinearReg;
