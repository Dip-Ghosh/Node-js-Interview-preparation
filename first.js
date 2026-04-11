
//descructing
const { add, subtract, multiply, division } = require('./calc')

console.log(add(8,2));
console.log(subtract(8,2));
console.log(multiply(8,2));
console.log(division(8,2));

const obj = {
    a: "Original Value",
    b: 6
}

console.log(obj.a);
obj.a = "New Value";
console.log(obj.a);

console.log(obj.b);
obj.b = 8;
console.log(obj.b);

//Gloal Node js Object

console.log(module);
console.log(__filename);
console.log(__dirname);

//set timeout
console.log('Start time')
setTimeout(() => {
    console.log("Time Out");
}, 3000)

console.log("Clear timeout");

clearTimeout()

let i = 1;

timerObj =setInterval(() => {
    if (i <= 5) {
        console.log(i);
        i++
    } else {
        clearInterval(timerObj)
    }

}, 1000);


console.log("Hello " + process.argv[2]);

process.on('beforeExit', () => {
    console.log("Before exit fire");
})

process.on("Exit", () => {
    console.log("Exit event fire");
})
console.log("Process")

import chalk from 'chalk';
console.log(chalk.bgMagenta("Hello World"));
console.log(chalk.bgGreenBright("Success"))
console.log(chalk.bgYellow("warning"))
console.log(chalk.bgRed("eroor"))

const os = require('os');
console.log(os.hostname(), os.freemem(), os.platform(), os.arch());

//REPL -> read, eval, print, loop ---- A CLI Tool for Js Command

//Event Loop


