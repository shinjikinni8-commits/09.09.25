// 1. Запросите у пользователя его имя и выведите в ответ: «Привет, его имя!».
let namee = prompt("Enter your name:");
alert("Hello, " + namee + "!");

// 2. Запросите у пользователя год его рождения, посчитайте, сколько ему лет и выведите результат. Текущий год укажите в коде как константу.
const current_year = 2025;
let birthYear = prompt("Enter your year of birth:");
let age = current_year - birthYear;
alert("You are " + age + " years old.");

// 3. Запросите у пользователя длину стороны квадрата и вы-ведите периметр такого квадрата.
let side = prompt("Enter the side length of the square:");
let perimeter = 4 * side;
alert("The perimeter of the square is " + perimeter);

// 4. Запросите у пользователя радиус окружности и выведите площадь такой окружности.
let radius = prompt("Enter the radius of the circle:");
let area = Math.PI * radius * radius;
alert("The area of the circle is " + area);

// 5. Запросите у пользователя расстояние в км между двумя городами и за сколько часов он хочет добраться. Посчи-тайте скорость, с которой необходимо двигаться, чтобы успеть вовремя.
let distance = prompt("Enter the distance between two cities (in km):");
let time = prompt("Enter the number of hours to get there:");
let speed = distance / time;
alert("You need to move at a speed of " + speed + " km/h");

// 6. Реализуйте конвертор валют. Пользователь вводит долла-ры, программа переводит в евро. Курс валюты храните в константе.
let dollars = prompt("Enter the amount in USD:");
const rate = 0.92;
let euros = dollars * rate;
alert(dollars + " USD = " + euros + " EUR");

// 7. Пользователь указывает объем флешки в Гб. Программа должна посчитать сколько файлов размером в 820 Мб по-мещается на флешку.
let flashGB = prompt("Enter the flash drive capacity in GB:");
let flashMB = flashGB * 1024;
let fileSize = 820;
let filesCount = Math.floor(flashMB / fileSize);
alert("You can store " + filesCount + " files of 820 MB on the flash drive.");
