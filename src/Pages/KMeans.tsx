import "./model.css";
import React, { useState } from "react";
import * as tf from "@tensorflow/tfjs";

type KMeansModel = {
  centroids: number[][];
  min: number[];
  max: number[];
};

const KMeans: React.FC = () => {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [formData, setFormData] = useState({ sl: 5.1, sw: 3.5, pl: 1.4, pw: 0.2 });

  // Assign clusters based on squared Euclidean distance
  function assignClusters(X: tf.Tensor2D, centroids: tf.Tensor2D) {
    const distances = X.expandDims(1).sub(centroids.expandDims(0)).pow(2).sum(2);
    return distances.argMin(1); // 0-based cluster index
  }

  const predict = async (sample: number[]) => {
  try {
    const res = await fetch("/models/kMeans/kmeans_elbow.json");
    if (!res.ok) throw new Error(`Failed to load model json: ${res.status}`);
    const modelData: KMeansModel = await res.json();

    const result = tf.tidy(() => {
      const centroids = tf.tensor2d(modelData.centroids);
      const min = tf.tensor1d(modelData.min);
      const max = tf.tensor1d(modelData.max);

      const inputData = tf.tensor2d([sample]); // [1,4]
      const normalized = inputData.sub(min).div(max.sub(min)) as tf.Tensor2D;

      const assignments = assignClusters(normalized, centroids);
      return { clusterTensor: assignments, centroids };
    });

    const cluster = (await result.clusterTensor.data())[0];
    const label:Record<number,string> = {
      0:"Iris Versicolor",
      1:"Iris Virginica",
      2:"Iris Setosa"
    }
    setPrediction(label[cluster]);

    result.clusterTensor.dispose();
    result.centroids.dispose();
    } catch (err) {
      console.error("Prediction error:", err);
      setPrediction("Prediction failed. Check console for details.");
    }
  };

  const inputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev=>({
      ...prev,
      [name]:value===""?"":parseFloat(value)
    }))
  };

  const formSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sample = [formData.sl, formData.sw, formData.pl, formData.pw];
    predict(sample);
  };

  return (
    <div className="model_main">
      <h1>K-Means Cluster Prediction</h1>
      <div className="model_controller">
        <div className="model_left">
          <form onSubmit={formSubmit}>
            <div className="form_controller">
              <div className="form_separation">
                <label>SepalLengthCm</label>
                <input type="number" step="0.1" name="sl" value={formData.sl} onChange={inputChange} placeholder="Sepal Length in Cm" />
              </div>
              <div className="form_separation">
                <label>SepalWidthCm</label>
                <input type="number" step="0.1" name="sw" value={formData.sw} onChange={inputChange} placeholder="Sepal Width in Cm" />
              </div>
              <div className="form_separation">
                <label>PetalLengthCm</label>
                <input type="number" step="0.1" name="pl" value={formData.pl} onChange={inputChange} placeholder="Petal Length in Cm" />
              </div>
              <div className="form_separation">
                <label>PetalWidthCm</label>
                <input type="number" step="0.1" name="pw" value={formData.pw} onChange={inputChange} placeholder="Petal Width in Cm" />
              </div>
              <div className="form_separation" style={{ gridColumn: "2", gridRow: "3" }}>
                <button type="submit">Run Prediction</button>
              </div>
            </div>
          </form>
          {prediction && <p className="para">{prediction}</p>}
        </div>
        <div className="model_right">
            <h2>What is KMeans Cluster?</h2>
            <p>K-Means is an unsupervised machine learning algorithm used for clustering data into groups.</p>
            <p>It groups data points into K clusters based on their similarity.</p>
            <p>Each cluster has a centroid (center point), and data points are assigned to the nearest centroid.</p>
            <p>Works well when you don’t have labels (no supervised target variable).</p>
            <h2>Why Do We Need KMeans Cluster?</h2>
            <div className="list_items">
                <ul>
                <li>To discover patterns in unlabeled data.</li>
                <li>Useful for customer segmentation (grouping users by behavior).</li>
                <li>Helps in image compression (grouping similar colors).</li>
                <li>Simplifies large datasets by grouping similar data together.</li>
                <li>Can be used for anomaly detection (finding outliers far from clusters).</li>
                </ul>
            </div>
            <h2>How I Trained This Model</h2>
            <div>
                <ul>
                <li>Prepared a dataset without labels (only features X₁, X₂, …).</li>
                <li>Selected K (number of clusters).</li>
                <li>Assigned each data point to the nearest cluster centroid.</li>
                <li>Recalculated centroids as the mean of all points in each cluster.</li>
                <li>Repeated assignment and update steps until centroids stabilized.</li>
                <li>Saved the trained model as .json + weight files.</li>
                <li>Imported it into the React.js frontend to make predictions based on user inputs.</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default KMeans;
