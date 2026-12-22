function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b == 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

function showResult(operation) {
  var first = document.getElementById("num1").value;
  var second = document.getElementById("num2").value;
  var result = document.getElementById("result");

  if (first == "" || second == "") {
    result.textContent = "Please enter both numbers";
  } else {
    result.textContent = "Result: " + operation(Number(first), Number(second));
  }
}

document.getElementById("add").addEventListener("click", function () {
  showResult(add);
});

document.getElementById("subtract").addEventListener("click", function () {
  showResult(subtract);
});

document.getElementById("multiply").addEventListener("click", function () {
  showResult(multiply);
});

document.getElementById("divide").addEventListener("click", function () {
  showResult(divide);
});
