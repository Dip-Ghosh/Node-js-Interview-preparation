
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