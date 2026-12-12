// ЗАДАЧА 1: Базовый синтаксис функции
// 1. Создай функцию sayHello, которая принимает имя (name) и выводит "Привет, name!"
// 2. Если имя не передано — используй значение по умолчанию "Гость"
// 3. Вызови функцию 3 раза с разными аргументами

// function sayHello(name = "Гость") {
//     if (typeof name !== `string`) {
//         return (`Такого имени не может быть`)
//     }
//     return(`Привет, ${name}!`)
// }
//
// console.log(sayHello())
// console.log(sayHello("Ирина"))
// console.log(sayHello(4))

// ЗАДАЧА 2: Параметры, аргументы и return
// 1. Создай функцию sum(a, b), которая возвращает сумму двух чисел
// 2. Выведи результат её работы в console.log
// 3. Сделай вторую функцию multiply(a, b), где b имеет значение по умолчанию

// function sumFunc(a, b) {
//     return a + b
// }
//
// console.log(sumFunc(2, 5))
//
// function multiply(a, b = 3) {
//     return a + b
// }
//
// console.log(multiply(2))


// ЗАДАЧА 3: Область видимости
// 1. Создай переменную outside = "Я снаружи"
// 2. Создай функцию testScope(), внутри которой объяви переменную inside = "Я внутри"
// 3. Попробуй вывести inside снаружи функции (ожидаем ошибку)
// 4. Выведи outside внутри функции. Объясни результат

// let outside = 'Я снаружи'
//
// function testScope() {
//     let inside = 'Я внутри'
//     console.log(outside)
// }
//
// console.log(outside)
// console.log(inside)

/*Переменная inside не может быть вызвана, так как находится внутри функции и, соответственно,
* существует только внутри неё. Переменная же outside может быть вызвана, т.к. она была задана
* вне пределах функции и является глобальной (только я не совсем понимаю откуда берётся undefined)*/


// ЗАДАЧА 4: Виды функций — практика
// 1. Создай function declaration
// 2. Создай function expression
// 3. Создай стрелочную функцию
// 4. Все функции должны выводить разные фразы

// function firstFunc(age) {
//     console.log(`Your current age is ${age}!`)
// }
//
// firstFunc(30)
//
// const secondFunc = function(name) {
//     console.log(`Hi, ${name}!`)
// }
//
// secondFunc('Mark')
//
// const thirdFunc = (country, hometown) => {
//     console.log(`You were born in ${country}, ${hometown}`)
// }
//
// thirdFunc('Russia', 'Kemerov')


// ЗАДАЧА 5: Callback-функции
// 1. Создай функцию calc(a, b, operation), где operation — callback
// 2. Передай в неё callback для сложения, затем для умножения

// function calc(a, b, operation) {
//     console.log(`${a} + ${b} = ${operation(a, b)}`)
// }
//
// function operation(a, b) {
//     return a + b
// }
//
// calc(2, 3, operation)
//
// function multiply(c, d, operationSecond) {
//     console.log(`${c} + ${d} = ${operationSecond(c, d)}`)
// }
//
// function operationSecond(c, d) {
//     return c * d
// }
//
// multiply(6, -5, operationSecond)

// ЗАДАЧА 6: arguments — работа с неизвестным числом аргументов
// 1. Создай функцию logAll(), которая выводит ВСЕ переданные аргументы
// 2. Вызови её с разным количеством аргументов

// function logAll() {
//     console.log(arguments);
// }
//
// logAll(1, `fgffg`, true, null)


// ЗАДАЧА 7: Замыкание — базовая практика
// 1. Создай функцию createCounter(), которая возвращает внутреннюю функцию
// 2. Внутренняя функция должна увеличивать счётчик и выводить его
// 3. Создай два независимых счётчика и протестируй

// function createCounter(n = 0) {
//     function toSum() {
//         return n++
//     }
//     return toSum
// }
//
// const plus = createCounter()
// console.log(plus())
// console.log(plus())
// console.log(plus())

// ЗАДАЧА 10: Замыкание — параметризация
// 1. Создай функцию makeAdder(n), которая возвращает функцию,
//    прибавляющую к числу значение n
// 2. Например: const add5 = makeAdder(5); add5(10) → 15

// function makeAdder(n) {
//     function sumNum(z) {
//         return z + n
//     }
//     return sumNum
// }
//
// const add5 = makeAdder(5)
// console.log(add5(10))

// ЗАДАЧА 11: Рекурсия — факториал
// 1. Создай функцию factorial(n), которая считает факториал рекурсивно
// 2. Вызови её для нескольких значений
// P.S. Формулу факториала можно подгуглить, только формулу, без решения в коде

// const factorial = (n) => {
//     if (n === 1) {
//         return 1;
//     }
//     return n * factorial(n - 1)
// }
//
// console.log(factorial(4))

// ЗАДАЧА 12: Рекурсия — вывод чисел от N до 1
// 1. Создай функцию printDown(n), которая выводит числа: n, n-1, ..., 1
// 2. Используй только рекурсию

// Я не понимаю почему у меня отображается помимо цифр undefined

// function printDown(n) {
//     if (n === 1) {
//         console.log(n);
//         console.log('Стоп')
//         return
//     }
//     console.log(n)
//     printDown(n - 1)
// }
//
// printDown(5)

