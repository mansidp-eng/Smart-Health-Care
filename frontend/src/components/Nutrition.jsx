import { useState } from "react";

export default function Nutrition() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("male");

  const [caloriesEaten, setCaloriesEaten] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    let bmr;

    if (gender === "male") {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const dailyCalories = Math.round(bmr * 1.2);
    const remaining = dailyCalories - caloriesEaten;

    setResult({ dailyCalories, remaining });
  };

  return (
    <div className="card">
      <h2>Nutrition Tracker</h2>

      <input
        type="number"
        placeholder="Age (years)"
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="number"
        placeholder="Height (cm)"
        onChange={(e) => setHeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Weight (kg)"
        onChange={(e) => setWeight(e.target.value)}
      />

      <select onChange={(e) => setGender(e.target.value)}>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <input
        type="number"
        placeholder="Calories consumed today"
        onChange={(e) => setCaloriesEaten(e.target.value)}
      />

      <button onClick={calculate}>Calculate</button>

      {result && (
        <p>
          Daily Required Calories: <b>{result.dailyCalories}</b> kcal <br />
          Remaining Calories: <b>{result.remaining}</b> kcal
        </p>
      )}
    </div>
  );
}

