const add = (a, b) => {
    return a + b;
}

const subtract = (a, b) => {
    return a - b;
}


const multiply = (a, b) => {
    return a * b;
}

const division = (a, b) => {
    return a / b;
}

const cObj = {
    add,
    subtract,
    multiply,
    division,
}

module.exports =cObj;