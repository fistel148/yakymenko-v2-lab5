// Фільтр каталогу рослин за освітленням і складністю догляду
const filterForm = document.getElementById("filter");
const lightSelect = document.getElementById("light");
const difficultySelect = document.getElementById("difficulty");
const countText = document.getElementById("count");
const cards = document.querySelectorAll(".plant");

function applyFilter() {
  const light = lightSelect.value;
  const difficulty = difficultySelect.value;
  let shown = 0;

  cards.forEach(function (card) {
    const okLight = light === "all" || card.dataset.light === light;
    const okDifficulty = difficulty === "all" || card.dataset.difficulty === difficulty;
    const visible = okLight && okDifficulty;
    card.hidden = !visible;
    if (visible) {
      shown++;
    }
  });

  if (shown === 0) {
    countText.textContent = "Немає рослин для таких умов. Спробуйте змінити фільтр.";
  } else {
    countText.textContent = "Показано рослин: " + shown + " з " + cards.length;
  }
}

lightSelect.addEventListener("change", applyFilter);
difficultySelect.addEventListener("change", applyFilter);

// Після скидання форми значення оновлюються не одразу, тому фільтр запускаємо з затримкою
filterForm.addEventListener("reset", function () {
  setTimeout(applyFilter, 0);
});
