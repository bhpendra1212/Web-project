function calculate(op) {
  const a = document.getElementById("num1").value;
  const b = document.getElementById("num2").value;
  const output = document.getElementById("result");

  if (a === "" || b === "") {
    output.textContent = "Please enter both numbers";
    return;
  }

  const x = Number(a), y = Number(b);
  let result;
  if (op === "+") result = x + y;
  else if (op === "-") result = x - y;
  else if (op === "*") result = x * y;
  else result = y === 0 ? "Cannot divide by zero" : x / y;

  output.textContent = "Result: " + result;
}