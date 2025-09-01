// App.tsx
import React, { useState } from "react";
import * as tf from "@tensorflow/tfjs";

type KMeansModel = {
  centroids: number[][]; 
  min: number[];
  max: number[];
};

const KMeans: React.FC = () => {
  const [prediction, setPrediction] = useState<string | null>(null);

  // Assign clusters based on distance to centroids
  function assignClusters(X: tf.Tensor2D, centroids: tf.Tensor2D) {
    const distances = X.expandDims(1).sub(centroids.expandDims(0)).pow(2).sum(2);
    return distances.argMin(1);
  }

  const handlePredict = async () => {
    try {
      // Load model JSON (saved from Node training)
      const res = await fetch("/models/kMeans/kmeans_silhouette.json");
      const modelData: KMeansModel = await res.json();

      const centroids = tf.tensor2d(modelData.centroids);
      const min = tf.tensor1d(modelData.min);
      const max = tf.tensor1d(modelData.max);

      // Hardcoded input data
      const inputData = tf.tensor2d([[5.1, 3.5, 1.4, 0.2]]);

      // Normalize using saved min/max
      const normalized = inputData.sub(min).div(max.sub(min)) as tf.Tensor2D;

      // Predict cluster
      const assignments = assignClusters(normalized, centroids);
      const cluster = (await assignments.data())[0];

      setPrediction(`Cluster ${cluster + 1}`);

      // Cleanup
      centroids.dispose();
      min.dispose();
      max.dispose();
      inputData.dispose();
      normalized.dispose();
      assignments.dispose();
    } catch (err) {
      console.error("Prediction error:", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen text-xl">
      <h1 className="text-2xl font-bold mb-4">K-Means Cluster Prediction</h1>
      <button
        onClick={handlePredict}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow"
      >
        Run Prediction
      </button>
      {prediction && <p className="mt-4">{prediction}</p>}
    </div>
  );
};

export default KMeans;
