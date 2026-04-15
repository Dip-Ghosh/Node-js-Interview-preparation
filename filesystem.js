const fs = require('fs');

fs.stat('./node_modules', (error, data) => {
    if (error) console.log(error);
    else console.log(data);
})

let existFlag = fs.existsSync(process.argv[1]);
console.log(existFlag);

fs.readFile('text.txt', (error, data) => {
    console.log(data.toString());
})

fs.writeFile('text.txt', 'New content 1', (err) => {
    if (err) console.log(err);

    else console.log("File Written successfully");
})

let content = fs.readFileSync('./package.json');
console.log(content);

fs.writeFile('text.txt', content, (err) => {
    if (err) console.log(err);
    else console.log("file write successfully");
})

const source = process.argv[2];
const destination = process.argv[3]

fs.copyFile(source, destination, (err) => {
    if (err) console.log(err);
    else console.log("success");
})

fs.appendFile('text.txt', "\n Hello Bangladesh", (err) => {
    if (err) console.log(err);
})