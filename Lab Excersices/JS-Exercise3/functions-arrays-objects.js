// Functions (regular, arrow, anonymous)
function calculateDiscount(price, discountPercent) {
    return price - (price * discountPercent / 100);
}

const formatPrice = price => '$' + price.toFixed(2);

const discountedPrice = (function() {
    return formatPrice(calculateDiscount(100, 25));
})();
console.log(discountedPrice);

const createCounter = () => {
    let count = 0;
    return () => ++count;
};
const counter = createCounter();
counter(); counter(); counter();
console.log(counter()); // 4th call result

// Arrays
let books = ['Book1', 'Book2', 'Book3', 'Book4', 'Book5'];
books.splice(1, 1, 'NewBook');
books.push('LastBook');
books.forEach((book, idx) => console.log((idx+1) + ': ' + book));

function lastThreeProduct(arr) {
    const lastThree = arr.slice(-3);
    let product = 1;
    for (let num of lastThree) product *= num;
    return product;
}
console.log(lastThreeProduct([2,4,6,8,10]));

// Objects
let movie = {
    title: 'Movie',
    year: 2023,
    genres: ['Action','Drama'],
    info: function() { return `${this.title} (${this.year}): ${this.genres.join(', ')}`; }
};
movie.year = 2024;
movie.director = 'John Doe';
console.log(movie.info());

let playlist = {
    songs: [],
    addSong: function(song) {
        this.songs.push(song);
        console.log(this.songs);
    }
};
playlist.addSong('Song1');
playlist.addSong('Song2');
console.log(Object.keys(playlist));

// Constructors and Classes
class Vehicle {
    constructor(type, speed) { this.type = type; this.speed = speed; }
    move() { return `${this.type} moves at ${this.speed} mph`; }
}
const car = new Vehicle('Car', 60);
const bicycle = new Vehicle('Bicycle', 15);
console.log(car.move(), bicycle.move());

class Pet {
    constructor(name, type) { this.name = name; this.type = type; }
    describe() { return `${this.name} is a ${this.type}`; }
}
class Dog extends Pet {
    constructor(name, type, breed) { super(name,type); this.breed = breed; }
    describe() { return `${this.name} is a ${this.type}, breed: ${this.breed}`; }
}
const dog = new Dog('Rover','Dog','Labrador');
console.log(dog.describe());

// Employee Directory
class Employee {
    constructor(name, role) { this.name = name; this.role = role; }
    introduce() { return `${this.name}, ${this.role}`; }
}
function Department() { this.employees = []; }
Department.prototype.addEmployee = function(emp) { this.employees.push(emp); };
const listRoles = dept => dept.employees.map(emp => emp.role);

const dept = new Department();
dept.addEmployee(new Employee('Alice','Manager'));
dept.addEmployee(new Employee('Bob','Developer'));
dept.addEmployee(new Employee('Eve','Designer'));
dept.employees.forEach(emp => console.log(emp.introduce()));
console.log(listRoles(dept));
