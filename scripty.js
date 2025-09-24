// connecting buttons and the display

let display = document.querySelector(".display-box");
let allNumbers = [...document.querySelectorAll(".nums")];
let operators = [...document.querySelectorAll(".operator")];

let currentDisplay = display.textContent;
let firstNumber;
let secondNumber;
let operator;
let result;

// false: user is entering the first number or no operation
// true: user has picked an operator and is entering the second number
let waitForSecNumber = false;

allNumbers.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "." && display.textContent.includes(".")) {
      // check if the user trying to press multiple ","
      return;
    }

    if (display.textContent === "0" && btn.textContent !== ".") {
      display.textContent = btn.textContent;
    } else {
      display.textContent += btn.textContent;
    }
  });
});

function add(num1, num2) {
  return num1 + num2;
}
function subtract(num1, num2) {
  return num1 - num2;
}
function multiply(num1, num2) {
  return num1 * num2;
}
function divide(num1, num2) {
  if (num2 === 0) {
    return alert("Error. you can't divide by 0");
  }
  return num1 / num2;
}
function operate(num1, num2, op) {
  switch (op) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);
  }
}

operators.forEach((op) => {
  // checking for negative values
  op.addEventListener("click", () => {
    if (op.textContent === "-") {
      if (display.textContent === "0" || display.textContent === "-") {
        display.textContent = "-";
        return;
      }
    }

    if (
      op.textContent === "+" ||
      op.textContent === "-" ||
      op.textContent === "*" ||
      op.textContent === "/"
    ) {
      if (waitForSecNumber) {
        secondNumber = parseFloat(parseFloat(display.textContent).toFixed(2));
        result = operate(firstNumber, secondNumber, operator);
        display.textContent = result;
        firstNumber = result;
      }

      firstNumber = parseFloat(parseFloat(display.textContent).toFixed(2));
      operator = op.textContent;
      waitForSecNumber = true; // here will move the flow of the operation to the condition above
      display.textContent = "0";
      console.log(`operator: ${operator}`);
      console.log(`first number: ${firstNumber}`);
    }
    //  =====================================

    if (op.textContent === "=") {
      // if the user enters a negative number
      secondNumber = parseFloat(parseFloat(display.textContent).toFixed(2));
      console.log(`second number: ${secondNumber}`);
      result = operate(firstNumber, secondNumber, operator);
      display.textContent = result;
      waitForSecNumber = false; //stops the operation after pressing "="
    }

    if (op.textContent === "C") {
      firstNumber = null;
      secondNumber = null;
      operator = null;
      waitForSecNumber = false;
      display.textContent = "0";
    }
  });
});
