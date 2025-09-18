"use strict";
document.write('<h1>Задача 2</h1>');
document.write('<h2>Розробити клас «Керівник танців»</h2>');
document.write('<hr>');
document.write('<h3>Відповідь в консолі</h3>');
if (confirm('Почати тестування?')) {
    class DanceLeader {
        constructor(initialBoysName, initialGirlsName) {
            this.boysName = initialBoysName;
            this.girlsName = initialGirlsName;
        }
        // Метод випадкового вибору імені хлопця 
        randBoyName() {
            const randBoyIndex = Math.floor(Math.random() * this.boysName.length);
            return this.boysName[randBoyIndex];
        }
        // Метод випадкового вибору імені дівчини 
        randGirlName() {
            const randGirlIndex = Math.floor(Math.random() * this.girlsName.length);
            return this.girlsName[randGirlIndex];
        }
        // Метод виведення пари для танців 
        showCouple() {
            console.log(`${this.randBoyName()} + ${this.randGirlName()}`);
        }
        // Метод run – кожні 5 секунд виводить нову пару для танців
        run() {
            return setInterval(() => {
                this.showCouple();
            }, 5000);
        }
    }
    const danceInstructor = new DanceLeader(["Oleh", "Andriy", "Taras", "Mykola"], ["Olena", "Kateryna", "Iryna", "Sofiia"]);
    console.log(danceInstructor);
    console.log(`randBoyName --- ${danceInstructor.randBoyName()}`);
    console.log(`randGirlName --- ${danceInstructor.randGirlName()}`);
    console.log('--- showCouple ---');
    danceInstructor.showCouple();
    console.log('--- run ---');
    danceInstructor.run();
}
