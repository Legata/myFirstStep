let title = "Проект Х";
let screens = "Простые, Сложные, Интерактивные";
let screenPrice = Math.round(Math.random() * 10000);
let rollback = Math.floor(Math.random() * 100);
let fullPrice = 100000;
let adaptive = true;

console.log(typeof(title),typeof(fullPrice),typeof(adaptive));
console.log(screens.length)
console.log("Стоимость верстки экранов " + screenPrice + " рублей", "Стоимость разработки сайта " + fullPrice + " рублей")
console.log(screens.toLowerCase().split(", "))
console.log((fullPrice * (rollback/100)))