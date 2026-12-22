function calculate(op) {
  const first = document.getElementById("a").value;
  const second = document.getElementById("b").value;
  const result = document.getElementById("result");

  if (first === "" || second === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  const x = Number(first);
  const y = Number(second);
  let answer;

  if (op === "add") answer = x + y;
  else if (op === "subtract") answer = x - y;
  else if (op === "multiply") answer = x * y;
  else if (y === 0) {
    result.textContent = "Cannot divide by zero.";
    return;
  } else answer = x / y;

  // toPrecision removes floating-point noise such as 0.1 + 0.2
  result.textContent = "Result: " + Number(answer.toPrecision(12));
}

document.querySelectorAll("button[data-op]").forEach(function (button) {
  button.addEventListener("click", function () {
    calculate(button.dataset.op);
  });
});
