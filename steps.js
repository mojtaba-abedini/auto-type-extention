module.exports = [
    `{
// String
let color = "Yellow";
let firstName = 'Mojtaba';
let lastName = "Abedini";
}`,

    `{
// Number
let length = 16;
let weight = 7.5;
}`,

    `{
// BigInt
let x = 1234567890123456789012345n;
let y = BigInt(1234567890123456789012345);
}`,

    `{
// Boolean
let x = true;
let y = false;
}`,

    `{
// Object
const person = {firstName:"Mojtaba", lastName:"Abedini"};
console.log(person.firstName)
console.log(person.lastName)

}`,

    `{
// Array object
const cars = ["Volvo", "BMW","Toyota"];

console.log(cars[1])
}`,

    `{
// Date object
const date = new Date("2025-12-10");
console.log(date)
}`,

    `{
// Undefined
let x;
let y;
}`,

    `{
// Null
let x = null;
let y = null;
}`,

    `{
// Symbol
const x = Symbol();
const y = Symbol();
}`

        `
const id = Symbol("id");
const person = {};

person[id] = 123;

console.log(person[id]); // 123
console.log(person.id); // undefined
`
];
