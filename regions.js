// Фільтр і сортування карток регіонів
const dlcSelect = document.getElementById("dlc");
const sortSelect = document.getElementById("sort");
const list = document.getElementById("regions");
const countText = document.getElementById("count");
const cards = Array.from(document.querySelectorAll(".region-card"));
const mapOrder = cards.slice(); // початковий порядок, як на схемі

function update() {
  const dlc = dlcSelect.value;
  const sort = sortSelect.value;
  let sorted = mapOrder.slice();

  if (sort === "level") {
    sorted.sort(function (a, b) {
      return Number(a.dataset.level) - Number(b.dataset.level);
    });
  } else if (sort === "name") {
    sorted.sort(function (a, b) {
      const nameA = a.querySelector("h2").textContent;
      const nameB = b.querySelector("h2").textContent;
      return nameA.localeCompare(nameB, "uk");
    });
  }

  let shown = 0;
  sorted.forEach(function (card) {
    list.appendChild(card); // переносимо картку в потрібне місце
    const visible = dlc === "all" || card.dataset.dlc === dlc;
    card.hidden = !visible;
    if (visible) {
      shown++;
    }
  });
  countText.textContent = "Показано регіонів: " + shown + " з " + cards.length;
}

dlcSelect.addEventListener("change", update);
sortSelect.addEventListener("change", update);
