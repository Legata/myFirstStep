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


const showTypeOf = function (variable) {
    console.log(variable, typeof variable)
}

const allServicePrices = function getAllServicePrices() {
    return servicePrice1 + servicePrice2
}

function getFullPrice() {
    fullPrice = screenPrice + allServicePrices()
    return fullPrice
}

function getTitle(word) {
    word = word.trim().toLowerCase()
    return word[0].toUpperCase() + word.slice(1)

}

servicePercentPrice = function getServicePercentPrices() {
    return Math.ceil(fullPrice - (fullPrice * (rollback / 100)))
}

const getRollbackMessage = function (price) {
    if (price > 30000) {
        return "Даем скидку в 10%"
    } else if (price <= 30000 && price > 15000) {
        return "Даем скидку в 5%"
    } else if (price <= 15000 && price >= 0) {
        return "Скидка не предусмотрена"
    } else if (price < 0) {
        return "Что то пошло не так"
    }

}



showTypeOf(title);
showTypeOf(screenPrice);
showTypeOf(adaptive);


console.log(getRollbackMessage(fullPrice));
console.log(getTitle(title))
console.log(servicePercentPrice());
console.log("Стоимость верстки экранов " + screenPrice + " рублей", "Стоимость разработки сайта " + fullPrice + " рублей")


