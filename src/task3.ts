document.write('<h1>Задача 3</h1>')
document.write(`<h2>Розробити клас «MultChecker» для перевірки таблиці множення.</h2>`)  
document.write('<hr>')


if (confirm('Почати тестування?')) {

   class MultChecker {
      baseNumber: number        // число, яке перевіряємо
      correctAnswers: number    // кількість правильних відповідей
      incorrectAnswers: number  // кількість неправильних відповідей
      answer: number            // правильна відповідь на поточне питання
      answerUser: number        // відповідь користувача

      constructor(initialBaseNumber: number) {
         this.baseNumber = initialBaseNumber
         this.correctAnswers = 0
         this.incorrectAnswers = 0
         this.answer = 0
         this.answerUser = 0
      }

      // Генерує приклад та запитує відповідь користувача
      askQuestion(): void {
         const num: number = Math.floor(Math.random() * 10)
         this.answer = this.baseNumber * num;

         const userInput: string | null = prompt(`Скільки буде ${this.baseNumber} * ${num}?`)

         // якщо користувач натиснув "Cancel", вважаємо 0
         this.answerUser = userInput !== null ? Number(userInput) : 0
      }

      // Перевіряє правильність відповіді 
      checkAnswer(): void {
         if (this.answer === this.answerUser) {
         this.correctAnswers++
         } else {
         this.incorrectAnswers++
         }
      }

      // Виводить результати тестування на сторінку 
      show(): void {
         document.write(`<h3>Кількість правильних відповідей: ${this.correctAnswers}</h3>`)
         document.write(`<h3>Кількість неправильних відповідей: ${this.incorrectAnswers}</h3>`)
      }
   }

   const numberInput: string | null = prompt('Введіть число, яке перевіряємо (наприклад, 7)')
   const number: number = numberInput !== null ? Number(numberInput) : 0

   const multChecker5: MultChecker = new MultChecker(number)

   for (let i = 0; i < 5; i++) {
      multChecker5.askQuestion()
      multChecker5.checkAnswer()
   }

   multChecker5.show()
}