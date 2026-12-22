const expr = document.getElementById("expression");
const result = document.getElementById("result");
const operators = "+−×÷";
let done = false;

function evaluateExpression(text) {
  const tokens = text.replaceAll(",", ".").split(/([+−×÷])/);
  let first = 0;
  if (tokens[0] === "") first = 2;
  let term = Number(tokens[first]) * (first ? -1 : 1);
  let sum = 0;
  for (let i = first + 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const next = Number(tokens[i + 1]);
    if (op === "×") term *= next;
    else if (op === "÷") {
      if (next === 0) return "Ділення на нуль";
      term /= next;
    } else {
      sum += term;
      term = op === "+" ? next : -next;
    }
  }
  const value = Number((sum + term).toPrecision(12));
  if (!Number.isFinite(value)) return "Переповнення";
  return value.toLocaleString("uk-UA", {
    useGrouping: false, maximumSignificantDigits: 12
  }).replace("-", "−");
}

function press(key) {
  let s = expr.value;
  if (key === "=") {
    if (!s || operators.includes(s.at(-1))) return;
    result.value = evaluateExpression(s);
    document.querySelector("[role=status]").textContent = result.value;
    done = true;
    return;
  }
  if (done && key !== "⌫") {
    s = operators.includes(key) && /[0-9]/.test(result.value)
      ? result.value : "";
  }
  done = false;
  if (key === "C") s = "";
  else if (key === "⌫") s = s.slice(0, -1);
  else if (operators.includes(key)) {
    if (!s || s === "−") {
      if (key !== "−") return;
      s = "−";
    } else {
      if (operators.includes(s.at(-1))) s = s.slice(0, -1);
      s += key;
    }
  } else {
    const last = s.split(/[+−×÷]/).at(-1);
    if (key === "," && last.includes(",")) return;
    if (key === "," && !last) s += "0";
    s += key;
  }
  expr.value = s;
  expr.scrollLeft = expr.scrollWidth;
  result.value = "0";
}

document.getElementById("keys").addEventListener("click", event => {
  if (event.target.matches("button")) {
    press(event.target.textContent);
    if (event.detail) event.target.blur();
  }
});
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.key === "Enter" && event.target.matches("button")) return;
  const map = {Enter:"=", Backspace:"⌫", Escape:"C",
    "/":"÷", "*":"×", "-":"−", ".":","};
  const key = map[event.key] || event.key;
  if (/^[0-9,+−×÷=C⌫]$/.test(key)) {
    event.preventDefault();
    press(key);
  }
});
