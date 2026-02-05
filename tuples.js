// Tuples: fixed size and known types of elements, order matters
// Tuples are a special type of array that can hold a fixed number of elements of different types. 
// They are useful when you want to represent a collection of related values that have different types.
// Tuple declaration and initialization
var person = ["Abdul Rehman", 25];
console.log(person[0]);
console.log(person[1]);
var data = [
    ["Abdul Rehman", 25],
    ["Ali", 30],
    ["Sara", 28]
];
console.log(data[1][1]);
var customer = ["Rehman", 24];
customer.push("Mirza", 200);
console.log(customer);
