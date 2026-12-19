
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);

  // Handle number clicks
const handleNumber = (value) => {

  if (value === "." && display.includes(".") && !waitingForSecond) {
    return;
  }

  if (display === "0" && value !== ".") {
    setDisplay(value);
  } else if (waitingForSecond) {
    setDisplay(value === "." ? "0." : value);
    setWaitingForSecond(false);
  } else {
    setDisplay(display + value);
  }

};


  // Handle operator clicks
  const handleOperator = (op) => {

    setFirstNumber(Number(display));
    setOperator(op);
    setWaitingForSecond(true);

  };

  //Keyboard Handling
useEffect(() => {

  const handleKeyDown = (event) => {

    const key = event.key;

    if (/^[0-9]$/.test(key)) {
      handleNumber(key);
    }

    else if (["+", "-", "*", "/"].includes(key)) {
      handleOperator(key);
    }

    else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculate();
    }

    else if (key === "Backspace") {
      deleteNumber();
    }

    else if (key === "Escape") {
      clearDisplay();
    }

    else if (key === ".") {
      handleNumber(".");
    }

    else if (key === "%") {
      handlePercentage();
    }

  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };

}, [
  display,
  firstNumber,
  operator,
  waitingForSecond
]);


  // Perform calculation
  const calculate = () => {

  if (firstNumber === null || operator === null) {
    return;
  }

  let secondNumber = Number(display);
  let result;

  switch (operator) {

    case "+":
      result = firstNumber + secondNumber;
      break;

    case "-":
      result = firstNumber - secondNumber;
      break;

    case "*":
      result = firstNumber * secondNumber;
      break;

    case "/":
      result = secondNumber === 0
        ? "Error"
        : firstNumber / secondNumber;
      break;

    default:
      return;

  }

  setDisplay(
  typeof result === "number"
    ? String(Number(result.toPrecision(10)))
    : result
);
  setFirstNumber(null);
  setOperator(null);
  setWaitingForSecond(true);

};
  //Percentage Function
  const handlePercentage = () => {

  if (firstNumber !== null && operator !== null) {

    const percentage = (firstNumber * Number(display)) / 100;

    setDisplay(String(percentage));

  } else {

    setDisplay(String(Number(display) / 100));

  }

};

  // Clear calculator
  const clearDisplay = () => {

    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecond(false);

  };

  // Delete last digit
  const deleteNumber = () => {

    if (waitingForSecond) return;

    setDisplay(display.length > 1
      ? display.slice(0, -1)
      : "0"
    );

  };

  return (

    <div className="calculator-container">

      <div className="calculator">

  <div className="calculator-header">
    <h2>CALCULATOR</h2>
    <p>Smart & Simple</p>
  </div>

        <div className="display">
          <input type="text" value={display} readOnly />
        </div>

        <div className="buttons">

          <button onClick={clearDisplay}>AC</button>
          <button onClick={deleteNumber}>DEL</button>
          <button onClick={handlePercentage}>%</button>
          <button onClick={() => handleOperator("/")}>/</button>

          <button onClick={() => handleNumber("7")}>7</button>
          <button onClick={() => handleNumber("8")}>8</button>
          <button onClick={() => handleNumber("9")}>9</button>
          <button onClick={() => handleOperator("*")}>*</button>

          <button onClick={() => handleNumber("4")}>4</button>
          <button onClick={() => handleNumber("5")}>5</button>
          <button onClick={() => handleNumber("6")}>6</button>
          <button onClick={() => handleOperator("-")}>-</button>

          <button onClick={() => handleNumber("1")}>1</button>
          <button onClick={() => handleNumber("2")}>2</button>
          <button onClick={() => handleNumber("3")}>3</button>
          <button onClick={() => handleOperator("+")}>+</button>

          <button onClick={() => handleNumber("0")}>0</button>
          <button onClick={() => handleNumber(".")}>.</button>
          <button className="equal" onClick={calculate}>=</button>

        </div>

      </div>

    </div>

  );

}

export default App;
