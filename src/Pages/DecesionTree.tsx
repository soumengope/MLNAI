import "./model.css";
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
  const [formData, setFormData] = useState({
    age:30,
    race:"White",
    maritalStatus:"Single",
    tStage:"T2",
    nStage:"N3",
    sixthStage:"IIIC",
    differentiate:"Moderately differentiated",
    grade:2,
    aStage:"Regional",
    tumorSize:60,
    estroStatus:"Positive",
    progStatus:"Positive",
    rne:30,
    rnp:21,
    survivalMon:51
  })
  const sixthStage_val = ['IIA','IIB','IIC','IIIA','IIIB','IIIC'];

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
    return val as number;
  });
}


  async function predict(sample:(string | number)[]) {
    // Load model + encoders
    const modelRes = await fetch("/models/dTree/model.json");
    const modelJson = await modelRes.json();

    const encRes = await fetch("/models/dTree/encoders.json");
    const encoders: Encoders = await encRes.json();

    // Load decision tree
    const clf = DecisionTreeClassifier.load(modelJson);

    // Encode
    const encodedSample = encodeSample(sample, headers, encoders);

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

  const inputChange = (e:React.ChangeEvent<HTMLInputElement | HTMLSelectElement>)=>{
    const {name, value} = e.target;
    setFormData(prev => ({
        ...prev,
        [name]: name === "race" || name === "maritalStatus" || name === "tStage" || name === "nStage" || name === "sixthStage"
        || name === "differentiate" || name === "grade" || name === "aStage" || name === "estroStatus" || name === "progStatus"
        ? value : parseFloat(value)
    }));
  }
  
  const formSubmit = (e:React.FormEvent)=>{
    e.preventDefault();
    const dataArray = Object.values(formData);
    predict(dataArray)
  }

  return (
    <div className="model_main">
      <h1>Decesion Tree</h1>
      <div className="model_controller">
        <div className="model_left">
          <form onSubmit={formSubmit}>
            <div className="form_controller">
              <div className="form_separation">
                <label>Age</label>
                <input type="number" name="age" value={formData.age} onChange={inputChange} placeholder="Age" />
              </div>
              <div className='form_separation'>
                <label>Race</label>
                <select name="race" value={formData.race} onChange={inputChange}>
                    <option value="White">White</option>
                    <option value="Black">Black</option>
                    <option value="Other">Other</option>
                </select>
              </div>
              <div className='form_separation'>
                <label>Marital Status</label>
                <select name="maritalStatus" value={formData.maritalStatus} onChange={inputChange}>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                </select>
              </div>
              <div className='form_separation'>
                <label>T Stage</label>
                <select name="tStage" value={formData.tStage} onChange={inputChange}>
                    <option value="T1">T1</option>
                    <option value="T2">T2</option>
                    <option value="T3">T3</option>
                    <option value="T4">T4</option>
                </select>
              </div>
              <div className='form_separation'>
                <label>N Stage</label>
                <select name="nStage" value={formData.nStage} onChange={inputChange}>
                    <option value="N1">N1</option>
                    <option value="N2">N2</option>
                    <option value="N3">N3</option>
                </select>
              </div>
              <div className='form_separation'>
                <label>6th Stage</label>
                <select name="sixthStage" value={formData.sixthStage} onChange={inputChange}>
                    {
                      sixthStage_val.map((elem)=>{
                        return(<>
                           <option value={elem}>{elem}</option>
                        </>)
                      })
                    }
                </select>
              </div>
              <div className='form_separation'>
                <label>Differentiate</label>
                <select name="differentiate" value={formData.differentiate} onChange={inputChange}>
                    <option value="Poorly differentiated">Poorly differentiated</option>
                    <option value="Moderately differentiated">Moderately differentiated</option>
                    <option value="Well differentiated">Well differentiated</option>
                </select>
              </div>
              <div className='form_separation'>
                <label>Grade</label>
                <select name="grade" value={formData.grade} onChange={inputChange}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                </select>
              </div>
              <div className='form_separation'>
                <label>A Stage</label>
                <select name="aStage" value={formData.aStage} onChange={inputChange}>
                    <option value="Regional">Regional</option>
                    <option value="Distant">Distant</option>
                </select>
              </div>
              <div className="form_separation">
                <label>Tumor Size</label>
                <input type="number" name="tumorSize" value={formData.tumorSize} onChange={inputChange} placeholder="tumorSize" />
              </div>
              <div className='form_separation'>
                <label>Estrogen Status</label>
                <select name="estroStatus" value={formData.estroStatus} onChange={inputChange}>
                    <option value="Positive">Positive</option>
                    <option value="Negative">Negative</option>
                </select>
              </div>
              <div className='form_separation'>
                <label>Progesterone Status</label>
                <select name="progStatus" value={formData.progStatus} onChange={inputChange}>
                    <option value="Positive">Positive</option>
                    <option value="Negative">Negative</option>
                </select>
              </div>
              <div className="form_separation">
                <label>Regional Node</label>
                <input type="number" name="rne" value={formData.rne} onChange={inputChange} placeholder="Regional Node" />
              </div>
              <div className="form_separation">
                <label>RNP</label>
                <input type="number" name="rnp" value={formData.rnp} onChange={inputChange} placeholder="Reginol Node Positive" />
              </div>
              <div className="form_separation">
                <label>Survival Month</label>
                <input type="number" name="survivalMon" value={formData.survivalMon} onChange={inputChange} placeholder="Survival Month" />
              </div>
              
              <div className="form_separation" style={{gridColumn:"2"}}>
                <button type="submit">Predict</button>
              </div>
            </div>
          </form>
          {prediction && (<p className="para">Predicted Status: {prediction}</p>)}
        </div>
        <div className="model_right">
          <h2>What is Decesion Tree?</h2>
          <p>A Decision Tree is a supervised learning algorithm used for both classification and regression.</p>
          <p>It splits data into branches (like a flowchart) based on feature values until it reaches a decision.</p>
          <p>Each internal node = a test on a feature, each leaf node = an output (class/label or value).</p>
          <p>Example : deciding if a person will buy a product based on age, income, and interest.</p>
          <h2>Why Do We Need Decesion Tree?</h2>
          <div className="list_items">
              <ul>
              <li>Easy to visualize and interpret (like asking Yes/No questions).</li>
              <li>Handles both numerical and categorical data.</li>
              <li>Works well without feature scaling.</li>
              <li>Can capture non-linear relationships.</li>
              <li>Foundation of powerful models like Random Forest and Gradient Boosted Trees.</li>
              </ul>
          </div>
          <h2>How I Trained This Model</h2>
          <div>
              <ul>
              <li>Collected a dataset with multiple input features (X) and an output label (Y).</li>
              <li>Used TensorFlow.js with Node.js to train a Decision Tree Classifier.</li>
              <li>The model learned by splitting data into branches that minimize Gini Impurity / Entropy (for classification) or variance (for regression).</li>
              <li>Saved the trained model as .json + weight files.</li>
              <li>Imported it into the React.js frontend to make predictions based on user inputs.</li>
              </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
export default DecesionTree;