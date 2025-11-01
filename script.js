const input = document.querySelector("input");
const buttons = document.querySelectorAll("button");

let firstNum = "";
let secondNum = "";
let operator = "";
let result = "";
let state = "start";

const calculate = (num1, operator, num2) => {
  const number1 = Number(num1);
  const number2 = Number(num2);
  switch (operator) {
    case "+":
      return number1 + number2;

    case "-":
      return number1 - number2;

    case "*":
      return number1 * number2;

    case "/":
      return number2 !== 0 ? number1 / number2 : "error";

    default:
      return "";
  }
};

const appendNumber = (value, target) => {
  if (value === ".") {
    if (target.includes(value)) return target;
    if (target === "") return "0.";
  }
  return target + value;
};

const updateDisplay = () => {
  switch (state) {
    case "start":
      input.value = "";
      break;

    case "firstNum":
      input.value = firstNum;
      break;

    case "operator":
      input.value = `${firstNum} ${operator}`;
      break;

    case "secondNum":
      input.value = `${firstNum} ${operator} ${secondNum}`;
      break;

    case "result":
      input.value = result;
      break;

    default:
      input.value = "";
  }
};

const reset = () => {
  firstNum = "";
  secondNum = "";
  state = "start";
  operator = "";
  result = "";
};

const handler = (e) => {
  const value = e.target.textContent;
  const isNum = !isNaN(value) || value === ".";
  const isOp = ["+", "-", "*", "/"].includes(value);

  if (isNum) {
    switch (state) {
      case "start": {
        firstNum = appendNumber(value, "");
        state = "firstNum";
        break;
      }

      case "firstNum": {
        firstNum = appendNumber(value, firstNum);
        break;
      }

      case "operator": {
        secondNum = appendNumber(value, secondNum);
        state = "secondNum";
        break;
      }

      case "secondNum": {
        secondNum = appendNumber(value, secondNum);
        break;
      }

      case "result": {
        reset();
        firstNum = appendNumber(value, "");
        state = "firstNum";
        break;
      }
    }
    updateDisplay();
    return;
  }

  if (isOp) {
    switch (state) {
      case "start": {
        firstNum = "0";
        operator = value;
        state = "operator";
        break;
      }

      case "firstNum": {
        operator = value;
        state = "operator";
        break;
      }

      case "operator": {
        operator = value;
        break;
      }

      case "secondNum": {
        const y = calculate(firstNum, operator, secondNum);
        if (y === "error") {
          input.value = "error";
          reset();
          return;
        }
        reset();
        firstNum = y;
        operator = value;
        state = "operator";
        break;
      }

      case "result": {
        const x = result;
        reset();
        firstNum = x;
        operator = value;
        state = "operator";
        break;
      }
    }

    updateDisplay();
    return;
  }

  if (value === "=") {
    switch (state) {
      case "start":
        break;

      case "firstNum": {
        result = firstNum;
        state = "result";
        break;
      }

      case "operator": {
        secondNum = "0";
        result = calculate(firstNum, operator, secondNum);
        if (result === "error") {
          input.value = "error";
          reset();
          return;
        }
        state = "result";
        break;
      }

      case "secondNum": {
        result = calculate(firstNum, operator, secondNum);
        if (result === "error") {
          input.value = "error";
          reset();
          return;
        }
        state = "result";
        break;
      }

      case "result":
        break;
    }

    updateDisplay();
    return;
  }
  if (value === "C") {
    reset();
    updateDisplay();
    return;
  }

  if (value === "←") {
    switch (state) {
      case "start":
        break;

      case "firstNum": {
        firstNum = firstNum.slice(0, -1);
        if (firstNum === "") state = "start";
        break;
      }

      case "operator": {
        operator = "";
        state = "firstNum";
        break;
      }

      case "secondNum": {
        secondNum = secondNum.slice(0, -1);
        if (secondNum === "") state = "operator";
        break;
      }

      case "result": {
        reset();
        break;
      }
    }
    updateDisplay();
    return;
  }
};

const keyboardHandler = (e) => {
  e.preventDefault();

  const key = e.key;

  if (!isNaN(key) || key === ".") {
    handler({ target: { textContent: key } });
    return;
  }

  if (["+", "-", "*", "/"].includes(key)) {
    handler({ target: { textContent: key } });
    return;
  }

  if (key === "Enter" || key === "=") {
    handler({ target: { textContent: "=" } });
    return;
  }

  if (key === "Backspace") {
    handler({ target: { textContent: "←" } });
    return;
  }

  if (key === "Escape") {
    
    handler({ target: { textContent: "C" } });
    return;
  }
};
buttons.forEach((button) => button.addEventListener("click", handler));
document.addEventListener("keydown", keyboardHandler);
input.addEventListener("keydown", (e) => e.preventDefault());
