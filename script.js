// console.log("Hello World!")
// console.log("Again Hello World!")
//
// // ЗАДАЧА 1: var / let / const и области видимости
// // Создай переменные:
// // 1. Переменную с помощью var со значением "hello"
// // 2. Переменную с помощью let со значением 42
// // 3. Константу со значением true
// // 4. Внутри блока if создай переменные с теми же именами, но другими значениями
// // 5. Выведи все переменные до и после блока if — проанализируй разницу
// console.log(/*var greeting = "hello"
//     let number = 42
//     const answer = true
//     console.log(greeting, number, answer)
//
//     if (greeting !== "") {
//         var greeting = 23
//         let number = false
//         const answer = "goodbye"
//     }
//     console.log (greeting, number, answer); */)
//
//
// // ЗАДАЧА 2: Hoisting
// // 1. Попробуй обратиться к переменной a до её объявления (не меняя порядок строк)
// // 2. Затем объяви её через var и присвой любое число
// // 3. Повтори то же самое с переменной b, но объяви её через let
// // 4. Сравни поведение в консоли и объясни результат
// console.log(/*console.log(a)
//
// var a = 4
//
// // console.log (b)
// //
// // let b = 17*/);
//
//
// // ЗАДАЧА 3: Типы данных
// // 1. Создай переменные со значениями всех основных типов: string, number, boolean, null, undefined, object, symbol, bigint
// // 2. Выведи в консоль их типы через typeof
// console.log(/*const messageFirst = "why"
// const messageSecond = 93
// const messageThird = true
// const messageFourth = null
// const messageFith = undefined
// const messageSixth = {name: "Diana"}
// const messageSeventh = Symbol("key")
// const messageEighth = 67289n
//
// console.log (typeof messageFirst, messageSecond, messageThird, messageFourth, messageFith, messageSixth, messageSeventh, messageEighth)*/)
//
//
// // ЗАДАЧА 4: Преобразования типов — базовый уровень
// // 1. Создай переменную со строкой, содержащей число, например "15"
// // 2. Создай вторую переменную с числом, например 10
// // 3. Выполни сложение этих двух переменных и выведи результат
// // 4. Выполни вычитание этих двух переменных и выведи результат
// //    (Подумай, почему результаты отличаются)
// // 5. Создай переменную со значением true и попробуй выполнить с ней сложение с числом
// console.log(/*const strNum= "21"
// const realNum = 39
// const bool = true
//
// const sumNum = (strNum + realNum)
// const difNum = (strNum - realNum)
// const sumBool = realNum + bool
//
// console.log(sumNum)
// console.log(difNum)
// console.log(sumBool)*/);
//
//
// // ЗАДАЧА 5: Неявные преобразования
// // 1. Выведи результат выражений:
// //    "5" - 2
// //    "5" + 2
// //    true + 1
// //    false == 0
// //    null == undefined
// // 2. Проанализируй, почему получились такие результаты и объясни это
// console.log(/*console.log("5" - 2)
// console.log("5" + 2)
// console.log(true + 1)
// console.log(false == 0)
// console.log(null == undefined)*/)
//
//
// //Задача 1
//
// var greeting = "hello"
// let number = 42
// const answer = true
// console.log(greeting, number, answer)
//
// if (greeting !== "") {
//     var greeting = 23
//     let number = false
//     const answer = "goodbye"
// }
// console.log (greeting, number, answer)
// /* разница заключается в том, что переменная var поменяла
// своё значение со строчного hello в числовой 23, в то время,
// как остальные сохранили те же значения, что были заданы вначале */
//
// //Задача 2
// console.log(a)
//
// var a = 4
//
// // console.log (b)
// //
// // let b = 17
//
//
// /* Вывод переменной var отображается как undefind, в то время,
// как вывод переменной let выдаёт ошибку "нет доступа до инициализации"
// скорее всего это связано с тем, что переменная var позволяет произвести хостинг,
// но не доносит при этом значение */
//
// //Задача 3
// const messageFirst = "why"
// const messageSecond = 93
// const messageThird = true
// const messageFourth = null
// const messageFith = undefined
// const messageSixth = {name: "Diana"}
// const messageSeventh = Symbol("key")
// const messageEighth = 67289n
//
// console.log (typeof messageFirst, messageSecond, messageThird, messageFourth, messageFith, messageSixth, messageSeventh, messageEighth)
//
// //Задача 4
//
// const strNum= "21"
// const realNum = 39
// const bool = true
//
// const sumNum = (strNum + realNum)
// const difNum = (strNum - realNum)
// const sumBool = realNum + bool
//
// console.log(sumNum)
// console.log(difNum)
// console.log(sumBool)
//
//
// /* Возможно они отличаются по причине того, что складывать строки можно,
// а вычитать нельзя и при вычитании JS сразу пробует преобразовать данные в числа
// А при сложении булеан значения с числом JS вероятнее всего конвертирует true в 1,
// а false в 0*/
//
// //Задача 5
//
// console.log("5" - 2)
// console.log("5" + 2)
// console.log(true + 1)
// console.log(false == 0)
// console.log(null == undefined)
//
// /*В первом случае - строка превартилась в число, во втором - число в строку
// * в третьем - true превратилось в 1, в четвертом - false считалось как 0,
// * в пятом - null и undefined конвертировались в нули аналогично*/
