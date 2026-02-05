let names: string[] = [ "Abdul", "Rehman", "Ali" ]; // Array of strings
// console.log(names[0]);

// using generics

let empNames: Array<string> = [ "Abdul", "Rehman", "Ali" ];
let empAges: Array<number> = [25, 25, 21];
let empInfo: Array<any> = [ "Abdul", 25, null ]; // Array of any type

// multi type array
let values: (string | number)[] = ["Abdul", "Rehman", 25]

let val: Array<string | boolean> = [ "Ali", true, ]

// First array declaration and init:
let users: Array<string>;
users = [ "Abdul", "Ali"];


let employees: Array<string> = [ "Abdul", "Rehman", "Ali" ];
//iterate array using for loop
// index based loop
for (let i = 0; i < employees.length; i++) {
    console.log(employees[i]);
}

// for in loop
for (let e in employees){
    console.log(e + ":" + employees[e]);
}

