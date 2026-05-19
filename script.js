//  Light - Dark Theme
const toggleElement = document.querySelector(".themes__toggle");

const toggleDarkTheme = () => {
  toggleElement.classList.toggle("themes__toggle--isActive");
};

const toggleDarkThemeAccessability = (event) => event.key === "Enter" && toggleDarkTheme();

toggleElement.addEventListener("keydown", toggleDarkThemeAccessability);
toggleElement.addEventListener("click", toggleDarkTheme);

// Calculator Logic
let storedNumber = "";
let currentNumber = "";
let operation = "";
let shouldResetScreen = false;
let operationPressedAfterResult = false;
let maxDigits = 16;

const resultElement = document.querySelector(".calc__result");
const keyElements = document.querySelectorAll("[data-type]");

const updateUI = (value) => {
  let displayValue;

  if (value.toString().length > maxDigits) {
    // Convert the number to scientific form if it exceeds the limit
    displayValue = Number(value).toExponential(10); // decimal numbers in the scientific notation 10
  } else {
    // Formatting the number by placing a comma every 3 digits
    const stringValue = value.toString();
    displayValue = stringValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  // Show result on screen
  resultElement.innerHTML = !value ? "0" : displayValue;
};

const numberButtonHandler = (value) => {
  if (shouldResetScreen) {
    currentNumber = "";
    shouldResetScreen = false;

    if (!operationPressedAfterResult) {
      storedNumber = "";
      operation = "";
    }

    operationPressedAfterResult = false;
  }

  if (currentNumber.length >= maxDigits) return; // Prevent exceeding the maximum limit
  if (value === "." && currentNumber.includes(".")) return;
  if (value === "0" && !currentNumber) return;

  currentNumber += value;
  updateUI(currentNumber);
};

const restButtonHandler = () => {
  storedNumber = "";
  currentNumber = "";
  operation = "";
  updateUI(currentNumber);
};

const deletButtonHandler = () => {
  if (!currentNumber || currentNumber === "0") return;

  if (currentNumber.length === 1) {
    currentNumber = "";
  } else {
    currentNumber = currentNumber.substring(0, currentNumber.length - 1);
  }

  updateUI(currentNumber);
};

const excuteOpertation = () => {
  if (currentNumber && storedNumber && operation) {
    switch (operation) {
      case "+":
        storedNumber = parseFloat(storedNumber) + parseFloat(currentNumber);
        break;
      case "-":
        storedNumber = parseFloat(storedNumber) - parseFloat(currentNumber);
        break;
      case "*":
        storedNumber = parseFloat(storedNumber) * parseFloat(currentNumber);
        break;
      case "/":
        storedNumber = parseFloat(storedNumber) / parseFloat(currentNumber);
        break;
    }

    storedNumber = storedNumber.toString();
    currentNumber = "";

    updateUI(storedNumber);

    shouldResetScreen = true;
  }
};

const operationButtonHandler = (operationValue) => {
  if (!storedNumber && !currentNumber) return;

  if (shouldResetScreen) {
    shouldResetScreen = false;
    operation = operationValue;
    operationPressedAfterResult = true;
    return;
  }

  if (currentNumber && !storedNumber) {
    storedNumber = currentNumber;
    currentNumber = "";
    operation = operationValue;
    return;
  }

  if (storedNumber && currentNumber) {
    excuteOpertation();
  }

  operation = operationValue;
  operationPressedAfterResult = true;
};

const keyElementsHanlder = (element) => {
  element.addEventListener("click", () => {
    const type = element.dataset.type;

    if (type === "number") {
      numberButtonHandler(element.dataset.value);
    } else if (type === "operation") {
      switch (element.dataset.value) {
        case "c":
          restButtonHandler();
          break;
        case "Backspace":
          deletButtonHandler();
          break;
        case "Enter":
          excuteOpertation();
          break;
        default:
          operationButtonHandler(element.dataset.value);
      }
    }
  });
};

keyElements.forEach(keyElementsHanlder);

// Use keyboard as input source
const availableNumbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."];
const availableOperations = ["+", "-", "*", "/"];
const availableKeys = [...availableNumbers, ...availableOperations, "Backspace", "Enter", "c"];

window.addEventListener("keydown", (event) => {
  // keyboardWithoutHover(event.key);
  keyboardWithHover(event.key);
});

const keyboardWithoutHover = (key) => {
  if (availableNumbers.includes(key)) {
    numberButtonHandler(key);
  } else if (availableOperations.includes(key)) {
    operationButtonHandler(key);
  } else if (key === "Backspace") {
    deletButtonHandler();
  } else if (key === "Enter") {
    excuteOpertation();
  } else if (key === "c") {
    restButtonHandler();
  }
};

const keyboardWithHover = (key) => {
  if (availableKeys.includes(key)) {
    const elem = document.querySelector(`[data-value="${key}"]`);

    elem.classList.add("hover");
    elem.click();
    setTimeout(() => elem.classList.remove("hover"), 100);
  }
};
