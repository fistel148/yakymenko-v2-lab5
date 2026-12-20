// Відмітка пройдених етапів маршруту зі збереженням у localStorage
const STORAGE_KEY = "witcher-map-route";
const boxes = document.querySelectorAll("#route input[type=checkbox]");
const progressText = document.getElementById("progress");
const resetButton = document.getElementById("reset");

function loadDone() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveDone() {
  const done = [];
  boxes.forEach(function (box) {
    if (box.checked) {
      done.push(box.dataset.step);
    }
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  showProgress(done.length);
}

function showProgress(count) {
  progressText.textContent = "Пройдено: " + count + " з " + boxes.length;
  boxes.forEach(function (box) {
    box.closest(".step").classList.toggle("done", box.checked);
  });
}

const saved = loadDone();
boxes.forEach(function (box) {
  box.checked = saved.includes(box.dataset.step);
  box.addEventListener("change", saveDone);
});
showProgress(saved.length);

resetButton.addEventListener("click", function () {
  boxes.forEach(function (box) {
    box.checked = false;
  });
  saveDone();
});
