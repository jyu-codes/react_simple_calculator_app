import "./App.css";
import { useRef, useState } from "react";

function App() {
  const [result, setResult] = useState(0);
  const inputRef = useRef(null);
  const resultRef = useRef(null);

  const getValue = () => {
    return Number(inputRef.current.value);
  };

  const clearInput = () => {
    inputRef.current.value = "";
  };

  const add = (e) => {
    e.preventDefault();
    const inputVal = getValue();
    setResult((prev) => prev + inputVal);
    clearInput();
  };

  const subtract = (e) => {
    e.preventDefault();
    const inputVal = getValue();
    setResult((prev) => prev - inputVal);
    clearInput();
  };

  const multiply = (e) => {
    e.preventDefault();
    const inputVal = getValue();
    setResult((prev) => prev * inputVal);
    clearInput();
  };

  const divide = (e) => {
    e.preventDefault();
    const inputVal = getValue();
    if (inputVal === 0) {
      alert("Cannot divide by zero!");
      return;
    }
    setResult((prev) => prev / inputVal);
    clearInput();
  };

  const resetInput = (e) => {
    e.preventDefault();
    clearInput();
  };

  const resetResult = (e) => {
    e.preventDefault();
    setResult(0);
  };

  return (
        <div className="App">
            <div>
                <h1>Simplest Working Calculator</h1>
            </div>
            <form>
                <p ref={resultRef}>{result}</p>
                <input
                    pattern="[0-9]"
                    ref={inputRef}
                    type="number"
                    placeholder="Type a number"
                />
                <div className="buttons">
                <button onClick={add}>add</button>
                <button onClick={subtract}>subtract</button>
                <button onClick={multiply}>multiply</button>
                <button onClick={divide}>divide</button>

                <button onClick={resetInput}>reset input</button>
                <button onClick={resetResult}>reset result</button>
              </div>
            </form>
        </div>
    );
}

export default App;