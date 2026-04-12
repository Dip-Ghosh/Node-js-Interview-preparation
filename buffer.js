const buff = Buffer.alloc(5);
const buff1 = Buffer.from("NodeJs");

buff.write("NodeJs");

console.log(buff.toString());
console.log(buff);
console.log(buff1);

const buff2 = Buffer.from("Buffers");
buff2.fill("NewValue");
console.log(buff2.toString());
console.log(Buffer.byteLength(buff2))

