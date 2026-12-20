# Зелене підвіконня – довідник кімнатних рослин

Лабораторна робота №5 з освітньої компоненти «Веб-розробка».
Виконав: Якименко Даніл, група КІУКІу-25-1.

Сайт: https://fistel148.github.io/yakymenko-v2-lab5/

## Технічне завдання

### 1. Загальні відомості
Інформаційний довідковий сайт «Зелене підвіконня» про невибагливі кімнатні рослини. Призначення ресурсу – допомогти початківцям обрати рослину під умови своєї кімнати, правильно її поливати, розмістити й пересаджувати, а також розпізнати поширені проблеми та виправити їх.

### 2. Цільова аудиторія
Студенти, які живуть у гуртожитку чи на орендованій квартирі, та всі, хто вперше заводить кімнатні рослини. Вік – від 14 років.

### 3. Функціональні вимоги
- навігаційне меню на кожній сторінці з виділенням поточної сторінки;
- головна сторінка з картками-посиланнями на розділи та базовими правилами догляду;
- каталог рослин з фільтром за освітленням і складністю догляду (JavaScript) та лічильником показаних рослин;
- таблиця частоти поливу за сезонами;
- розкривні блоки «симптом – причина – що робити» на сторінці проблем;
- кнопка «Меню» для відкриття навігації на вузьких екранах;
- посилання «Перейти до вмісту» для користувачів клавіатури.

### 4. Структура сайту
| Сторінка | Призначення |
|---|---|
| index.html | Головна: опис ресурсу, картки розділів, три правила новачка, порада |
| plants.html | Каталог із шести рослин з фільтром |
| care.html | Полив за сезонами, розміщення горщика, пересадка |
| problems.html | Поширені проблеми, їх причини і способи вирішення |

### 5. Вимоги до дизайну
- стиль: світла «природна» тема з картками із заокругленими кутами;
- кольори: фон `#f7faf4`, темно-зелений `#1f5e2b` (заголовки, кнопки, активний пункт меню, підвал), зелений `#2f7d3b` (лінія під шапкою), світло-зелений `#e7f3e3` (головний блок, наведення на меню), коричневий `#8e4c12` (акценти), текст `#24301f`;
- шрифт: Segoe UI, Arial, sans-serif, базовий розмір 1rem;
- фотографії рослин у форматі JPEG 600×450 пікселів, логотип – власне зображення у форматі SVG.

### 6. Технічні вимоги
- технології: HTML5, CSS3 (Flexbox, Grid, змінні CSS, @media), JavaScript;
- семантична розмітка: header, nav, main, section, article, aside, figure, details, footer;
- адаптивність: три варіанти макета – понад 900px, 600–900px, до 600px;
- підтримувані браузери: Google Chrome, Mozilla Firefox, Microsoft Edge (останні версії);
- публікація через GitHub Pages.

### 7. Зовнішні матеріали
Тексти написані автором. Логотип `images/logo.svg` намальовано автором. Фотографії взято з Wikimedia Commons (зменшено та обрізано до 600×450):

| Файл | Джерело | Автор | Ліцензія |
|---|---|---|---|
| monstera.jpg | [Monstera_deliciosa2.jpg](https://commons.wikimedia.org/wiki/File:Monstera_deliciosa2.jpg) | Wikimedia Commons | CC BY-SA 3.0 |
| sansevieria.jpg | [Snake Plant (Sansevieria trifasciata 'Laurentii').jpg](https://commons.wikimedia.org/wiki/File:Snake_Plant_(Sansevieria_trifasciata_%27Laurentii%27).jpg) | Mokkie | CC BY-SA 3.0 |
| epipremnum.jpg | [Money Plant (Epipremnum aureum) 4.jpg](https://commons.wikimedia.org/wiki/File:Money_Plant_(Epipremnum_aureum)_4.jpg) | Mokkie | CC BY-SA 3.0 |
| ficus.jpg | [Ficus elastica leaves 02.JPG](https://commons.wikimedia.org/wiki/File:Ficus_elastica_leaves_02.JPG) | B.navez | CC BY-SA 3.0 |
| spathiphyllum.jpg | [Spathiphyllum cochlearispathum RTBG.jpg](https://commons.wikimedia.org/wiki/File:Spathiphyllum_cochlearispathum_RTBG.jpg) | JJ Harrison | CC BY-SA 3.0 |
| zamioculcas.jpg | [Zamioculcas zamiifolia 1.jpg](https://commons.wikimedia.org/wiki/File:Zamioculcas_zamiifolia_1.jpg) | WeFt | CC BY-SA 3.0 |

## Ліцензія
Код сайту поширюється за ліцензією MIT (файл LICENSE). Фотографії поширюються на умовах своїх ліцензій CC BY-SA 3.0, зазначених вище.
