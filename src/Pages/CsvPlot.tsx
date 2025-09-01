import { useEffect, useState } from "react";
import axios from "axios";
import Plot from "react-plotly.js";
import * as tf from "@tensorflow/tfjs";

interface Normalization {
  min: number;
  max: number;
}

interface CsvPlotProps {
  model: tf.LayersModel | null;
  normalization: Normalization | null;
}

function CsvPlot({ model, normalization }: CsvPlotProps) {
  const [years, setYears] = useState<number[]>([]);
  const [salary, setSalary] = useState<number[]>([]);
  const [predictedSalary, setPredictedSalary] = useState<number[]>([]);

  useEffect(() => {
    axios.get("/datasets/salary.csv")
      .then(res => {
        const rows = res.data.trim().split("\n").slice(1);
        const x: number[] = [], y: number[] = [];
        rows.forEach((row: string) => {
          const [YearsExperience, Salary] = row.split(",").map(Number);
          x.push(YearsExperience);
          y.push(Salary);
        });
        setYears(x);
        setSalary(y);
      })
      .catch(err => console.error("Error loading CSV:", err));
  }, []);

  useEffect(() => {
    if (!model || !normalization || years.length === 0) return;

    // Normalize inputs
    const normalizedX = years.map(x => (x - normalization.min) / (normalization.max - normalization.min));

    // Predict with TensorFlow.js model
    const inputTensor = tf.tensor2d(normalizedX, [normalizedX.length, 1]);
    const outputTensor = model.predict(inputTensor) as tf.Tensor;
    outputTensor.data().then(data => {
      setPredictedSalary(Array.from(data));
    });

    inputTensor.dispose();
    outputTensor.dispose();
  }, [model, normalization, years]);

  if (years.length === 0) return <p>Loading...</p>;

  return (
    <Plot
      data={[
        {
          x: years,
          y: salary,
          mode: "markers",
          type: "scatter",
          name: "Data Points",
          marker: { color: "blue" }
        },
        {
          x: years,
          y: predictedSalary,
          mode: "lines",
          type: "scatter",
          name: "Prediction Line",
          line: { color: "red" }
        }
      ]}
      layout={{
        title: "YearsExperience vs Salary (Model Prediction)",
        xaxis: { title: "Years of Experience" },
        yaxis: { title: "Salary" }
      }}
      style={{ width: "100%", height: "100%" }}
    />
  );
}

export default CsvPlot;
