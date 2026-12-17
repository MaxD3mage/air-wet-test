import { getRequests } from "./solution_task1.js";

// Исходные данные из задания

let zones = [
    { id: 1, hum: 35, target: 45, enabled: true },
    { id: 2, hum: 48, target: 50, enabled: true },
    { id: 3, hum: 60, target: 50, enabled: true },
    { id: 4, hum: 30, target: 45, enabled: false },
    { id: 5, hum: null, target: 45, enabled: true },
    { id: 6, hum: 150, target: 50, enabled: true }
];

let previousStates = {
    1: false,
    2: true,
    3: true,
    4: false,
    5: false,
    6: false
};

let hysteresis = 5;

let result = getRequests(zones, previousStates, hysteresis);

console.log("Исходный пример из задания");
console.log(result);


// Доп примеры

// 1) Влажность ниже порога включения
let zones1 = [
    { id: 1, hum: 35, target: 50, enabled: true }
];

let previousStates1 = { 1: false };

// Есть разрешение, 35 < 45, по итогу включаем, а регистр равен 1
console.log("1) ");
console.log(getRequests(zones1, previousStates1, 5));


// 2) При одинаковой влажности результат зависит от прошлого состояния
let zones2 = [
    { id: 1, hum: 48, target: 50, enabled: true },
    { id: 2, hum: 48, target: 50, enabled: true }
];

let previousStates2 = { 1: false, 2: true };

// 1 - ждет 45%, а 2 продолжает работать до 50%, Регистр равен 2 - т.к. включена только зона 2
console.log("2) ");
console.log(getRequests(zones2, previousStates2, 5));


// 3) Зону отключили, хотя раньше она работала
let zones3 = [
    { id: 1, hum: 20, target: 50, enabled: false }
];

let previousStates3 = { 1: true };

// Запроса нет, регистр равен 0, Датчик исправен, список ошибок пуст
console.log("3) ");
console.log(getRequests(zones3, previousStates3, 5));


// 4) Некорректные показания датчиков
let zones4 = [
    { id: 1, hum: null, target: 50, enabled: true },
    { id: 2, hum: 120, target: 50, enabled: true },
    { id: 3, hum: 0, target: 50, enabled: true },
    { id: 4, hum: "35", target: 50, enabled: true }
];

let previousStates4 = { 1: true, 2: true, 3: true, 4: true };

// Все неисправны, регистр равен 0, invalid_zones содержит [1, 2, 3, 4]
console.log("4) ");
console.log(getRequests(zones4, previousStates4, 5));


// 5) Впервые запускаем, у нас нет истории - поэтому {}
let zones5 = [
    { id: 1, hum: 48, target: 50, enabled: true },
    { id: 2, hum: 55, target: 50, enabled: true }
];

let previousStates5 = {};

// Только зона 1 ниже цели 50%, поэтому регистр равен 1
console.log("5) ");
console.log(getRequests(zones5, previousStates5, 5));


// 6) Проверка равенства порогам и расчёта регистра
let zones6 = [
    { id: 1, hum: 45, target: 50, enabled: true },
    { id: 2, hum: 50, target: 50, enabled: true },
    { id: 3, hum: 30, target: 50, enabled: true }
];

let previousStates6 = { 1: false, 2: true, 3: false };

// Зона 1 включится потому что 45% и hysteresis = 5, зона 2 выключится потому что 50%, зона 3 включится
// Активны зоны 1 и 3, регистр равен 2 ** 0 + 2 ** 2 = 1 + 4 = 5, ошибок нет
console.log("6) ");
console.log(getRequests(zones6, previousStates6, 5));