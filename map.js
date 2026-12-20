// Інтерактивна схема світу: опис регіону при виборі на схемі
const regionsInfo = {
  "white-orchard": {
    name: "Білий Сад",
    level: "1–3",
    text: "Невелике село на півдні Темерії, де починається гра. Тут зручно навчитися працювати з картою."
  },
  "velen": {
    name: "Велен (Нічия земля)",
    level: "4–20",
    text: "Спустошений війною край боліт і покинутих сіл. Тут розташоване Вороняче Гніздо Кривавого Барона."
  },
  "novigrad": {
    name: "Новіград",
    level: "10–25",
    text: "Найбільше вільне місто Півночі: торговці, ковалі, дошки оголошень і міські банди."
  },
  "oxenfurt": {
    name: "Оксенфурт",
    level: "10–25",
    text: "Університетське місто на річці Понтар, де починається доповнення «Кам'яні серця»."
  },
  "skellige": {
    name: "Острови Скелліге",
    level: "17–30",
    text: "Холодний архіпелаг на заході. Між островами доведеться плавати човном."
  },
  "kaer-morhen": {
    name: "Каер Морхен",
    level: "1 і 25+",
    text: "Стара фортеця відьмаків у горах. Тут проходять пролог і одна з головних битв сюжету."
  },
  "toussaint": {
    name: "Туссент",
    level: "34+",
    text: "Сонячне князівство виноградників з доповнення «Кров і вино» на окремій мапі."
  }
};

const mapRegions = document.querySelectorAll(".region");
const infoTitle = document.getElementById("info-title");
const infoLevel = document.getElementById("info-level");
const infoText = document.getElementById("info-text");
const infoLink = document.getElementById("info-link");

function showRegion(region) {
  const id = region.dataset.region;
  const info = regionsInfo[id];

  mapRegions.forEach(function (item) {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  region.classList.add("active");
  region.setAttribute("aria-pressed", "true");

  infoTitle.textContent = info.name;
  infoLevel.textContent = "Рекомендований рівень: " + info.level;
  infoText.textContent = info.text;
  infoLink.textContent = "Детальніше про " + info.name.split(" (")[0];
  infoLink.href = "regions.html#" + id;
}

mapRegions.forEach(function (region) {
  region.setAttribute("aria-pressed", "false");
  region.addEventListener("click", function () {
    showRegion(region);
  });
  // керування з клавіатури: Enter або пробіл
  region.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showRegion(region);
    }
  });
});
