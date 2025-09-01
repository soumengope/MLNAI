import "./lr.css";
import { useEffect, useState} from "react";
import * as tf from "@tensorflow/tfjs";
import axios from "axios";

interface Normalization{
    mean:number[],
    std:number[]
}

function LogisticReg() {
    const [model, setModel] = useState<tf.LayersModel | null>(null);
    const [normalization, setNormalization] = useState<Normalization | null>(null);
    const [prediction, setPrediction] = useState<string>('');
    const [formData, setFormData] = useState({
        pregnancies:2,
        glucose:197,
        bloodPressure:70,
        skinThickness:45,
        insulin:543,
        bmi:30.5,
        diabetesPed:0.158,
        age:53
    })

    useEffect(()=>{
        const loadModel = async()=>{
            const logModel = await tf.loadLayersModel('/models/logisticReg/model.json');
            setModel(logModel);
            const normalizeRes = await axios.get('/models/logisticReg/normalization.json');
            setNormalization(normalizeRes.data);
            
            // console.log('model and normalize loaded');
        }
        loadModel();
    },[])

    const inputChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }
    const formSubmit = (e:React.FormEvent)=>{
        e.preventDefault();
        const dataArray = Object.values(formData);
        predict(dataArray)
    }

    const predict = async(sample:number[])=>{
        if(!model || !normalization){
            alert('model not loaded');
            return;
        }
        const sampleTensor = tf.tensor2d([sample]);
        const meanTensor = tf.tensor2d([normalization.mean]);
        const stdTensor = tf.tensor2d([normalization.std]);
        const newSampleNorm = sampleTensor.sub(meanTensor).div(stdTensor);
        
        const prediction = model.predict(newSampleNorm) as tf.Tensor;
        const prob = (await prediction.data())[0].toFixed(4);
        setPrediction(prob);

        sampleTensor.dispose();
        meanTensor.dispose();
        stdTensor.dispose();
        newSampleNorm.dispose();
        prediction.dispose();
    }

    return(
        <div className="lr_main">
            <h1>Logistic Regression</h1>
            <div className="lr_controller">
                <div className="lr_left">
                    <form onSubmit={formSubmit}>
                        <div className="form_controller">
                            <div className='form_separation'>
                                <label>Pregnancies</label>
                                <input type="number" name="pregnancies" value={formData.pregnancies} onChange={inputChange} placeholder="Pregnancies" />
                            </div>
                            <div className='form_separation'>
                                <label>Glucose</label>
                                <input type="number" name="glucose" value={formData.glucose} onChange={inputChange} placeholder="Glucose" />
                            </div>
                            <div className='form_separation'>
                                <label>BloodPressure</label>
                                <input type="number" name="bloodPressure" value={formData.bloodPressure} onChange={inputChange} placeholder="BloodPressure" />
                            </div>
                            <div className='form_separation'>
                                <label>SkinThickness</label>
                                <input type="number" name="skinThickness" value={formData.skinThickness} onChange={inputChange} placeholder="SkinThickness" />
                            </div>
                            <div className='form_separation'>
                                <label>Insulin</label>
                                <input type="number" name="insulin" value={formData.insulin} onChange={inputChange} placeholder="Insulin" />
                            </div>
                            <div className='form_separation'>
                                <label>BMI</label>
                                <input type="number" name="bmi" value={formData.bmi} onChange={inputChange} placeholder="BMI" />
                            </div>
                            <div className='form_separation'>
                                <label>DiabetesPed</label>
                                <input type="number" name="diabetesPed" value={formData.diabetesPed} onChange={inputChange} placeholder="DiabetesPed" />
                            </div>
                            <div className='form_separation'>
                                <label>Age</label>
                                <input type="number" name="age" value={formData.age} onChange={inputChange} placeholder="Age" />
                            </div>
                            <div className="lr_formButton">
                                <button type="submit">Predict</button>
                            </div>
                        </div>
                    </form>
                    {prediction !=='' && <p className='para'>{prediction} - {parseFloat(prediction) > 0.5 ? 'Likely Diabetics' : 'Not Likely Diabetics'}</p>}
                </div>
                <div className="lr_right">
                   <h2>What is Logistic Regression?</h2>
                <p>Logistic Regression is a classification algorithm, not for predicting continuous values like linear regression.</p>
                <p>It predicts probabilities of classes and maps them using the sigmoid function to output 0 or 1 (or multiple classes for multiclass classification).</p>
                <p>Example: Predicting whether an email is spam or not spam, or whether a patient has a disease or not.</p>
                <h2>Formula</h2>
                <div className="list_items">
                    <ul>
                    <li>P(Y=1)=1+e−(b0​+b1​X1​+…+bnXn)1​</li>
                    <li>P(Y=1) → probability that Y = 1</li>
                    <li>b₀ → intercept</li>
                    <li>b₁, …, bn → coefficients for each feature</li>
                    <li>Output is between 0 and 1; threshold (usually 0.5) decides the predicted class.</li>
                    </ul>
                </div>
                <h2>Why Do We Need Logistic Regression?</h2>
                <div className="list_items">
                    <ul>
                    <li>For binary classification or categorical prediction.</li>
                    <li>Helps us understand how input features influence probability of an outcome.</li>
                    <li>Simple, interpretable, and forms the base for more complex classification models.</li>
                    <li>Example: Predicting customer churn, loan approval, disease presence.</li>
                    </ul>
                </div>
                <h2>How I Trained This Model</h2>
                <div>
                    <ul>
                    <li>Collected a dataset with input features (X₁, X₂, …, Xn) and binary/multiclass labels (Y).</li>
                    <li>Used TensorFlow.js with Node.js to train the model.</li>
                    <li>Minimized Binary Crossentropy Loss (for binary) or Categorical Crossentropy (for multiclass).</li>
                    <li>Saved the trained model as .json + weight files.</li>
                    <li>Imported it into React.js frontend for predictions.</li>
                    </ul>
                </div>
                </div>
            </div>
            
        </div>
    );
}

export default LogisticReg;