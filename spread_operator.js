// Spread in arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5];
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5]

// Spread in objects
const person = { name: "Emma", age: 22 };
const updatedPerson = { ...person, country: "Nigeria" };
console.log(updatedPerson); // { name: "Emma", age: 22, country: "Nigeria" }
