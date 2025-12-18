
function getValues() {
  let num1 = parseFloat(document.getElementById("num1").value) || 0;
  let num2 = parseFloat(document.getElementById("num2").value) || 0;
  return { num1, num2 };
}


function add() {
  let { num1, num2 } = getValues();
  document.getElementById("result").innerText = "Result: " + (num1 + num2);
}

function subtract() {
  let { num1, num2 } = getValues();
  document.getElementById("result").innerText = "Result: " + (num1 - num2);
}

function multiply() {
  let { num1, num2 } = getValues();
  document.getElementById("result").innerText = "Result: " + (num1 * num2);
}

function divide() {
  let { num1, num2 } = getValues();
  if (num2 === 0) {
    document.getElementById("result").innerText = "Result: Cannot divide by zero!";
  } else {
    document.getElementById("result").innerText = "Result: " + (num1 / num2);
  }
}


function square() {
  let { num1 } = getValues();
  document.getElementById("result").innerText = "Result: " + (num1 ** 2);
}

function cube() {
  let { num1 } = getValues();
  document.getElementById("result").innerText = "Result: " + (num1 ** 3);
}
