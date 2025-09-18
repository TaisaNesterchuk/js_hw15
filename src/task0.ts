document.write('<h1>Задача 0</h1>')
document.write(`<h2>Дано два об’єкта. Обидва містять масив цілих чисел. При цьому у одному з них є функція знаходження суми, а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням. Використати обидва методи стосовно обидвох об’єктів (використати call, apply).</h2>`)  
document.write('<hr>')
document.write('<h3>Відповідь в консолі</h3>')


if (confirm('Почати тестування?')) {

      interface ISum {
         arr: number[]
         sum(): number
      }

      interface IProduct {
         arr: number[]
         product(min: number, max: number): number
      }

      const obj1: ISum = {
         arr: [10, 45, 7, 18, 62, 3],
         sum(): number {
            return this.arr.reduce((acc: number, el: number) => acc + el, 0)
         }
      }

      const obj2: IProduct = {
         arr: [12, 4, 79, 50, 6, 83],
         product(min: number, max: number): number {
            return this.arr.reduce((acc: number, el: number) => (el >= min && el <= max) ? acc * el : acc, 1)}
      }

      console.log('----obj1----')
      console.log(`sum --- ${obj1.sum()}`)
      console.log(`product.call --- ${obj2.product.call(obj1, 1, 10)}`)
      console.log(`product.apply --- ${obj2.product.apply(obj1, [1, 10])}`)
      console.log(' ')
      console.log('----obj2----')
      console.log(`sum.call --- ${obj1.sum.call(obj2)}`)
      console.log(`product --- ${obj2.product(1, 10)}`)
}
