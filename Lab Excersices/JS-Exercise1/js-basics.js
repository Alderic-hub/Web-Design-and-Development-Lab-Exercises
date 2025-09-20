// Exercise 1: Variable Declarations and Reassignment
var favVar = 7;
let favLet = 8;
const favConst = 9;
favVar = 10;
favLet = 11;
console.log("var:", favVar);
console.log("let:", favLet);
console.log("const:", favConst);

// Exercise 2: Variable Scope
function scopeDemo() {
    var x = 5;
    let y = 6;
    if (true) {
        let y = 20;
        console.log("Inside if x:", x);
        console.log("Inside if y:", y);
    }
    console.log("Outside if x:", x);
    console.log("Outside if y:", y);
}
scopeDemo();

// Exercise 3: Statements and Operators
for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) {
        console.log(i * 2);
    } else {
        console.log(i);
    }
}

// Exercise 4: Function Declarations and Arrow Functions
function squareDecl(n) {
    return n * n;
}
const squareExpr = function(n) {
    return n * n;
};
const squareArrow = n => n * n;
console.log(squareDecl(4));
console.log(squareExpr(4));
console.log(squareArrow(4));
(function() {
    console.log("IIFE runs immediately");
})();

// Exercise 5: Parameters and Default Values
function createGreeting(name, greeting = "Hello") {
    return greeting + " " + name;
}
console.log(createGreeting("Alice"));
console.log(createGreeting("Bob", "Hi"));

// Exercise 6: Invoking Functions and this
const user = {
    name: "Charlie",
    sayHi: function() {
        console.log("Hi " + this.name);
    }
};
user.sayHi();
const sayHiVar = user.sayHi;
sayHiVar();
user.sayHi = () => console.log("Hi " + user.name);
user.sayHi();

// Exercise 7: Objects and Returning Objects
function createStudent(name, grades) {
    return {
        name: name,
        grades: grades,
        getAverage: function() {
            return this.grades.reduce((a, b) => a + b, 0) / this.grades.length;
        }
    };
}
const student = createStudent("David", [80, 90, 100]);
console.log(student);
console.log(student.getAverage());

// Exercise 8: Passing and Returning Different Things
function processInput(input, callback) {
    return {
        original: input,
        result: callback(input)
    };
}
console.log(processInput("hello", str => str.toUpperCase()));
console.log(processInput([1, 2, 3], arr => arr.map(x => x * 2)));

// Exercise 9: HTML Element Simulation
function createListItem(str) {
    return "<li>" + str + "</li>";
}
function createList(arr) {
    return "<ul>" + arr.map(createListItem).join("") + "</ul>";
}
console.log(createList(["apple", "banana", "cherry"]));

// Exercise 10: Advanced Function Concepts
function makeCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}
const counter = makeCounter();
console.log(counter());
console.log(counter());

function multiplyBy(factor) {
    return function(num) {
        return num * factor;
    };
}
const triple = multiplyBy(3);
console.log(triple(5));

function sumToN(n) {
    if (n === 1) return 1;
    return n + sumToN(n - 1);
}
console.log(sumToN(5));
