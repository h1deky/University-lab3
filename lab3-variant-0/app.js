const el = id => document.getElementById(id);
const photo = el("photo");
const choice = el("choice");
const descriptions = [
  photo.alt,
  "Засніжені вершини над хвойним лісом",
  "Дорога серед зелених схилів під хмарами",
  "Дерев’яні човни на бірюзовому озері",
  "Промені сонця над полем у ранковому тумані",
  "Морська хвиля на тлі світлого неба",
  "Гітари біля вікна в музичній студії",
  "Клавіші піаніно зблизька",
  "Музикант грає на акустичній гітарі"
];

function applySettings() {
  photo.width = el("w").valueAsNumber;
  photo.height = el("h").valueAsNumber;
  photo.style.borderWidth = el("border").value + "px";
  photo.alt = el("alt").value.trim();
  const size = photo.width + " × " + photo.height + " px";
  document.querySelector("figcaption").textContent =
    choice.value + ".jpg · " + size + " · Рамка " + photo.style.borderWidth;
}

function loadPhoto() {
  photo.src = "images/" + choice.value + ".jpg";
  el("alt").value = descriptions[choice.selectedIndex];
  el("w").value = 600;
  el("h").value = 400;
  el("border").value = 0;
  applySettings();
}

choice.addEventListener("change", loadPhoto);
el("reset").addEventListener("click", loadPhoto);
document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  applySettings();
});
loadPhoto();
