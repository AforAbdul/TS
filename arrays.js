// Array in TypeScript

// Array are dynamic in nature and can hold multiple values of different types at run time.

var names = ["Abdul", "Rehman", "Ali"]; // Array of strings
// console.log(names[0]);
// using generics
var empNames = ["Abdul", "Rehman", "Ali"];
var empAges = [25, 25, 21];
var empInfo = ["Abdul", 25, null]; // Array of any type
// multi type array
var values = ["Abdul", "Rehman", 25];
var val = ["Ali", true,];
// First array declaration and init:
var users;
users = ["Abdul", "Ali"];
var employees = ["Abdul", "Rehman", "Ali"];
//iterate array using for loop
// index based loop
for (var i = 0; i < employees.length; i++) {
    console.log(employees[i]);
}
// for in loop
for (var e in employees) {
    console.log(e + ":" + employees[e]);
}
