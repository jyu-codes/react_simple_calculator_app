import "./App.css";
import { useRef, useState } from "react";

function App() {
  const [result, setResult] = useState(0);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const getValue = () => {
    const val = parseFloat(inputRef.current.value);
    return isNaN(val) ? 0 : val;
  };

  const clearInput = () => {
    inputRef.current.value = "";
  };

  const operate = (callback) => {
    const value = getValue();

    const errorMessage = callback(value);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    setError("");
    clearInput();
  };

  const add = () =>
    operate((value) => setResult((prev) => prev + value));

  const subtract = () =>
    operate((value) => setResult((prev) => prev - value));

  const multiply = () =>
    operate((value) => setResult((prev) => prev * value));

  const divide = () =>
    operate((value) => {
      if (value === 0) return "Error: Cannot divide by zero";
      setResult((prev) => prev / value);
    });

  const resetInput = () => clearInput();

  const resetResult = () => {
    setResult(0);
    setError("");
  };

  return (
    <div className="App">
      <h1>Simplest Working Calculator</h1>

      <h2>Result: {result}</h2>

      <input ref={inputRef} type="number" placeholder="Enter a number" />

      {error && (
        <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>
      )}

      <div className="buttons">
        <button onClick={add}>add</button>
        <button onClick={subtract}>subtract</button>
        <button onClick={multiply}>multiply</button>
        <button onClick={divide}>divide</button>

        <button onClick={resetInput}>reset input</button>
        <button onClick={resetResult}>reset result</button>
      </div>
    </div>
  );
}

export default App;