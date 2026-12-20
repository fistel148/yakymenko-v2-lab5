// Відкриття та закриття меню на вузьких екранах
const menuButton = document.getElementById("menu-btn");
const menuList = document.getElementById("menu");

menuButton.addEventListener("click", function () {
  const isOpen = menuList.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
