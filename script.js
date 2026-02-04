'use strict';

let title = prompt("Как называется ваш проект?");
let screens = prompt("Какие типы экранов нужно разработать?");
let screenPrice = +prompt("Сколько будет стоить данная работа?");
let rollback = Math.floor(Math.random() * 100);
let adaptive = confirm("Нужен ли адаптив на сайте?");
let service1 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice1 = Number(prompt("Сколько это будет стоить?"));
let service2 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice2 = Number(prompt("Сколько это будет стоить?"));
let fullPrice = screenPrice + servicePrice1 + servicePrice2;
let servicePercentPrice = Math.ceil(fullPrice - rollback);
console.log(servicePercentPrice);

if (fullPrice > 30000) {
    console.log("Даем скидку в 10%")
} else if (fullPrice <= 30000 && fullPrice > 15000) {
    console.log("Даем скидку в 5%")
} else if (fullPrice <= 15000 && fullPrice >= 0) {
    console.log("Скидка не предусмотрена")
}else if (fullPrice < 0) {
    console.log("Что то пошло не так")
}

/*console.log(typeof(title),typeof(fullPrice),typeof(adaptive));
console.log(screens.length)
console.log("Стоимость верстки экранов " + screenPrice + " рублей", "Стоимость разработки сайта " + fullPrice + " рублей")
console.log(screens.toLowerCase().split(", "))
console.log((fullPrice * (rollback/100)))
*/
