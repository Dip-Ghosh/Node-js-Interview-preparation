const fs = require('fs');

// fs.stat('./node_modules', (error, data) => {
//     if (error) console.log(error);
//     else console.log(data);
// })

// let existFlag = fs.existsSync(process.argv[1]);
// console.log(existFlag);

// fs.readFile('text.txt', (error, data) => {
//     console.log(data.toString());
// })

fs.writeFile('text.txt', 'New content 1', (err) => {
    if (err) console.log(err);

    else console.log("File Written successfully");
})