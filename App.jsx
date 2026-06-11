import { useState } from "react";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (op) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult("Enter valid numbers");
      return;
    }

    switch (op) {
      case "+":
        setResult(a + b);
        break;
      case "-":
        setResult(a - b);
        break;
      case "*":
        setResult(a * b);
        break;
      case "/":
        setResult(b !== 0 ? a / b : "Cannot divide by 0");
        break;
      default:
        break;
    }
  };

  const clear = () => {
    setNum1("");
    setNum2("");
    setResult(null);
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Calculator 🧮</h1>

      <input
        type="number"
        placeholder="Number 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        style={{ padding: "10px", margin: "5px" }}
      />

      <input
        type="number"
        placeholder="Number 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        style={{ padding: "10px", margin: "5px" }}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => calculate("+")}>+</button>
        <button onClick={() => calculate("-")}>-</button>
        <button onClick={() => calculate("*")}>*</button>
        <button onClick={() => calculate("/")}>/</button>
        <button onClick={clear} style={{ marginLeft: "10px" }}>
          Clear
        </button>
      </div>

      <h2 style={{ marginTop: "20px" }}>Result: {result}</h2>
    </div>
  );
}

export default App;