'use strict'

const appData = {
    title: '',
    screens: [],
    screenPrice: 0,
    adaptive: true,
    rollback: 10,
    allServicePrices: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    services: {},
    start: function () {
        appData.asking();
        appData.addPrices();
        appData.getFullPrice();
        appData.getServicePercentPrices();
        appData.getTitle();

        appData.logger()
    },
    isNumber: function (num) {
        return !isNaN(parseFloat(num)) && isFinite(num)
    },
    isText: function (str) {
        if(typeof str !== 'string'){
            return false
        }
        return !appData.isNumber(str) && str.trim() !== '';
    },
    asking: function () {
        appData.title = prompt("Как называется ваш проект?", "Калькулятор верстки");
        while(!appData.isText(appData.title)){
            alert("Введите название проекта только текстом");
            appData.title =prompt("Как называется ваш проект?")
        }
        for (let i = 0; i < 2; i++) {
            let name = prompt("Какие типы экранов нужно разработать?");
            while(!appData.isText(appData.name)){
            alert("Введите название проекта только текстом");
            appData.name =prompt("Какие типы экранов нужно разработать?")
        }
            let price = 0

            do {
                price = prompt("Сколько будет стоить данная работа?");
            } while (!appData.isNumber(price))

            appData.screens.push({ id: i, name: name, price: price })
        }
        for (let i = 0; i < 2; i++) {
            let name = prompt("Какой дополнительный тип услуги нужен?");
            while(!appData.isText(appData.name)){
            alert("Введите название проекта только текстом");
            appData.name =prompt("Какой дополнительный тип услуги нужен?")
        }
            let price;
            while (!appData.isNumber(price)) {
                price = prompt("Сколько это будет стоить?")
            }
            appData.services[name] = +price
        }
        appData.adaptive = confirm("Нужен ли адаптив на сайте?");
    },
    addPrices: function () {
        for (let screen of appData.screens) {
            appData.screenPrice += +screen.price
        }
        for (let key in appData.services) {
            appData.allServicePrices += appData.services[key]
        }
    },
    getFullPrice: function () {
        appData.fullPrice = +appData.screenPrice + appData.allServicePrices
    },
    getServicePercentPrices: function () {
        appData.servicePercentPrice = appData.fullPrice - (appData.fullPrice * (appData.rollback / 100))
    },
    getTitle: function () {
        appData.title = appData.title.trim()[0].toUpperCase() + appData.title.trim().substring(1).toLowerCase()
    },
    getRollbackMessage: function (price) {
        if (price >= 30000) {
            return "Даем скидку в 10%"
        } else if (price < 30000 && price >= 15000) {
            return "Даем скидку в 5%"
        } else if (price < 15000 && price >= 0) {
            return "Скидка не предусмотрена"
        } else {
            return "Что то пошло не так"
        }
    },
    logger: function () {
        for (let key in appData) {
            console.log(key + ':', appData[key]);
        }
    },
}
appData.start()



