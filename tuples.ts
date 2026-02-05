// Tuples: fixed size and known types of elements, order matters
// Tuples are a special type of array that can hold a fixed number of elements of different types. 
// They are useful when you want to represent a collection of related values that have different types.


// Tuple declaration and initialization
let person: [string, number] = ["Abdul Rehman", 25];

console.log(person[0]);
console.log(person[1]);


let data: [string, number][] = [
    ["Abdul Rehman", 25],
    ["Ali", 30],
    ["Sara", 28]
];

console.log(data[1][1]);


let customer: [string, number] = ["Rehman", 24];
customer.push("Mirza", 200); // This will not cause an error at compile time, but it will violate the tuple's fixed size and type constraints. 
// The tuple is defined to hold only two elements (a string and a number), but we are trying to push two additional elements into it. This can lead to unexpected behavior and should be avoided.
console.log(customer)