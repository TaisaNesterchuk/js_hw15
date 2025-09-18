"use strict";
document.write('<h1>Задача 0</h1>');
document.write(`<h2>Дано два об’єкта. Обидва містять масив цілих чисел. При цьому у одному з них є функція знаходження суми, а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням. Використати обидва методи стосовно обидвох об’єктів (використати call, apply).</h2>`);
document.write('<hr>');
document.write('<h3>Відповідь в консолі</h3>');
if (confirm('Почати тестування?')) {
    const obj1 = {
        arr: [10, 45, 7, 18, 62, 3],
        sum() {
            return this.arr.reduce((acc, el) => acc + el, 0);
        }
    };
    const obj2 = {
        arr: [12, 4, 79, 50, 6, 83],
        product(min, max) {
            return this.arr.reduce((acc, el) => (el >= min && el <= max) ? acc * el : acc, 1);
        }
    };
    console.log('----obj1----');
    console.log(`sum --- ${obj1.sum()}`);
    console.log(`product.call --- ${obj2.product.call(obj1, 1, 10)}`);
    console.log(`product.apply --- ${obj2.product.apply(obj1, [1, 10])}`);
    console.log(' ');
    console.log('----obj2----');
    console.log(`sum.call --- ${obj1.sum.call(obj2)}`);
    console.log(`product --- ${obj2.product(1, 10)}`);
}
