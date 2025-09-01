import './mlr.css';
import { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import axios from "axios";

interface Normalization{
    min:number[],
    max:number[]
}

function MultipleLinearReg() {
    const [model, setModel] = useState<tf.LayersModel | null>(null);
    const [normalization, setNormalization] = useState<Normalization | null>(null);
    const [encoders, setEncoders] = useState(null);
    const headers:string[] = [
        "Country","Year","Status","Life expectancy","Adult Mortality","infant deaths","Alcohol","percentage expenditure",
        "Hepatitis B","Measles","BMI","under-five deaths","Polio","Total expenditure","Diphtheria","HIV/AIDS","GDP",
        "Population","thinness  1-19 years","thinness 5-9 years","Income composition of resources","Schooling"
    ]
    const [formData, setFormData] = useState({
    country: "Algeria",
    year: 2010,
    status: "Developing",
    lifexpt:74.7,
    adultmort:119,
    infantdth:21,
    alcohol:0.45,
    percenexpd:430.7175861,
    hepab:95,
    measles:103,
    bmi:53.9,
    undfivedth:24,
    polio:95,
    totalexpd:5.12,
    diph:95,
    hiv:0.1,
    population:4463.394675,
    thinness:36117637,
    onenineyear:5.9,
    fivenineyear:5.8,
    incomecomp:0.714
    });    
    const [prediction, setPrediction] = useState<string | number>('');

    useEffect(()=>{
        const loadModel = async()=>{
            const regModel = await tf.loadLayersModel('/models/multipleReg/model.json');
            setModel(regModel);
            const normalizeRes = await axios.get('/models/multipleReg/normParams.json');
            setNormalization(normalizeRes.data);
            const encodeVal = await axios.get('/models/multipleReg/encoders.json');
            setEncoders(encodeVal.data);
            console.log('model and normalize loaded');
        }
        loadModel();
    },[])

    const predict = async(sample:(number | string)[])=>{
        if(!model || !normalization || !encoders){
            alert('model not loaded');
            return;
        }
        const encodedInputs = sample.map((elem,i)=>{
            const head = headers[i];
            if(typeof elem === 'string' && encoders[head]){
                return encoders[head][elem] !== undefined ? encoders[head][elem]: 0;
            }
            return Number(elem);
        })
        const minTensor = tf.tensor1d(normalization.min);
        const maxTensor = tf.tensor1d(normalization.max);
        const sampleTensor = tf.tensor2d([encodedInputs]);
        const normSample = sampleTensor.sub(minTensor).div(maxTensor.sub(minTensor));
        const predictionTensor = model.predict(normSample) as tf.Tensor;
        const prediction = (await predictionTensor.data())[0].toFixed(2);
        setPrediction(prediction);

        sampleTensor.dispose();
        normSample.dispose();
        predictionTensor.dispose();
        minTensor.dispose();
        maxTensor.dispose();
    }

    const inputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: name === "country" || name === "status" ? value : parseFloat(value)
        }));
    };

    const formSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(formData.country === '' || formData.year <0 || formData.status === ''){
            alert('inputs aren not valid');
            return;
        }
        const dataArray = Object.values(formData);

        predict(dataArray)
    };

    return(
        <div className='mlr_main'>
            <h1>Multiple Linear Regression</h1>
            <div className='mlr_controller'>
                <div className='mlr_left'>
                <form onSubmit={formSubmit}>
                    <div className='form_controller'>
                        <div className='form_separation'>
                        <label>Country</label>
                        <select name="country" value={formData.country} onChange={inputChange}>
                            <option value="">Select Country</option>
                            <option value="Algeria">Algeria</option>
                            <option value="Brazil">Brazil</option>
                            <option value="Canada">Canada</option>
                         </select>
                        </div>
                        <div className='form_separation'>
                            <label>Year</label>
                            <input type="number" name="year" value={formData.year} onChange={inputChange} placeholder="Year" />
                        </div>
                    
                        <div className='form_separation'>
                            <label>Status</label>
                            <select name="status" value={formData.status} onChange={inputChange}>
                                <option value="">Select status</option>
                                <option value="Developing">Developing</option>
                                <option value="Developed">Developed</option>
                            </select>
                        </div>
                        <div className='form_separation'>
                            <label>Life expectancy</label>
                            <input type="number" name="lifexpt" value={formData.lifexpt} onChange={inputChange} placeholder="Life expectancy" />
                        </div>
                        <div className='form_separation'>
                            <label>Adult mortality</label>
                            <input type="number" name="adultmort" value={formData.adultmort} onChange={inputChange} placeholder="Adult mortality" />
                        </div>
                        <div className='form_separation'>
                            <label>Infant death</label>
                            <input type="number" name="infantdth" value={formData.infantdth} onChange={inputChange} placeholder="Infant death" />
                        </div>
                        <div className='form_separation'>
                            <label>Alcohol</label>
                            <input type="number" name="alcohol" value={formData.alcohol} onChange={inputChange} placeholder="Alcohol" />
                        </div>
                        <div className='form_separation'>
                            <label>percentage expenditure</label>
                            <input type="number" name="percenexpd" value={formData.percenexpd} onChange={inputChange} placeholder="percentage expenditure" />
                        </div>
                        <div className='form_separation'>
                            <label>Hepatities B</label>
                            <input type="number" name="hepab" value={formData.hepab} onChange={inputChange} placeholder="Hepatities B" />
                        </div>

                        <div className='form_separation'>
                            <label>Measles</label>
                            <input type="number" name="measles" value={formData.measles} onChange={inputChange} placeholder="Measles" />
                        </div>
                        <div className='form_separation'>
                            <label>BMI</label>
                            <input type="number" name="bmi" value={formData.bmi} onChange={inputChange} placeholder="BMI" />
                        </div>
                        <div className='form_separation'>
                            <label>under five death</label>
                            <input type="number" name="undfivedth" value={formData.undfivedth} onChange={inputChange} placeholder="under five death" />
                        </div>
                        <div className='form_separation'>
                            <label>polio</label>
                            <input type="number" name="polio" value={formData.polio} onChange={inputChange} placeholder="polio" />
                        </div>
                        <div className='form_separation'>
                            <label>Total expenditure</label>
                            <input type="number" name="totalexpd" value={formData.totalexpd} onChange={inputChange} placeholder="Total expenditure" />
                        </div>
                        <div className='form_separation'>
                            <label>Diphtheria</label>
                            <input type="number" name="diph" value={formData.diph} onChange={inputChange} placeholder="Diphtheria" /><br/>
                        </div>
                        <div className='form_separation'>
                            <label>HIV/AIDS</label>
                            <input type="number" name="hiv" value={formData.hiv} onChange={inputChange} placeholder="HIV/AIDS" />
                        </div>
                        <div className='form_separation'>
                            <label>population</label>
                            <input type="number" name="population" value={formData.population} onChange={inputChange} placeholder="population" />
                        </div>
                        <div className='form_separation'>
                            <label>thinness</label>
                            <input type="number" name="thinness" value={formData.thinness} onChange={inputChange} placeholder="thinness" />
                        </div>
                        <div className='form_separation'>
                            <label>thiness 1-19 years</label>
                            <input type="number" name="onenineyear" value={formData.onenineyear} onChange={inputChange} placeholder="thiness 1-19 years" />
                        </div>
                        <div className='form_separation'>
                            <label>thinness 5-9 years</label>
                            <input type="number" name="fivenineyear" value={formData.fivenineyear} onChange={inputChange} placeholder="thinness 5-9 years" />
                        </div>
                        <div className='form_separation'>
                            <label>Income composition</label>
                            <input type="number" name="incomecomp" value={formData.incomecomp} onChange={inputChange} placeholder="Income composition of resources" />
                        </div>
                        <div className='form_separation_button'>
                            <button type="submit">Predict</button>
                        </div>
                    </div>

                </form>
                {prediction !=='' && <p className='para'>Predicted output is : {prediction}</p>}
            </div>
            <div className='mlr_right'>
                <h2>What is Multiple Linear Regression?</h2>
                <p>Multiple Linear Regression (MLR) is an extension of simple linear regression.</p>
                <p>It models the relationship between one dependent variable (Y) and two or more independent variables (X₁, X₂, …, Xn).</p>
                <p>Instead of fitting a straight line in 2D, MLR fits a hyperplane in higher dimensions.</p>
                <h2>Formula</h2>
                <div className="list_items">
                    <ul>
                    <li>Y=b0​+b1​X1​+b2​X2​+…+bnXn</li>
                    <li>b₀ → intercept</li>
                    <li>b₁, b₂, … bn → coefficients (slopes for each feature)</li>
                    </ul>
                </div>
                <h2>Why Do We Need Multiple Linear Regression?</h2>
                <div className="list_items">
                    <ul>
                    <li>Real-world problems often depend on multiple factors, not just one.</li>
                    <li>Helps analyze how several features together affect the output.</li>
                    <li>Useful for forecasting, predictions, and business insights.</li>
                    <li>Example: Predicting house price using square footage, number of bedrooms, and location score.</li>
                    </ul>
                </div>
                <h2>How I Trained This Model</h2>
                <div>
                    <ul>
                    <li>Collected a dataset with multiple features (X₁, X₂, …, Xn).</li>
                    <li>Used TensorFlow.js with Node.js to train the model.</li>
                    <li>TThe model learned by minimizing Mean Squared Error (MSE).</li>
                    <li>Saved the trained model as .json + weight files.</li>
                    <li>Imported it into React.js frontend for predictions.</li>
                    </ul>
                </div>
            </div>

            </div>
        </div>
    );
}

export default MultipleLinearReg;