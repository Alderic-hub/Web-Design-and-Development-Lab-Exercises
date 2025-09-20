// Objects

const student = {
    name: "Alice",
    age: 20,
    grades: [80, 90, 70, 85]
};

function averageGrade(student) {
    let sum = 0;
    for (let i = 0; i < student.grades.length; i++) {
        sum += student.grades[i];
    }
    return sum / student.grades.length;
}

console.log("Average grade:", averageGrade(student));

const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    getInfo: function() {
        return this.brand + " " + this.model + " (" + this.year + ")";
    }
};

console.log(car.getInfo());

const cart = [
    { item: "Book", price: 10 },
    { item: "Pen", price: 2 },
    { item: "Bag", price: 30 }
];

function totalCart(cart) {
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }
    return total;
}

console.log("Total cart:", totalCart(cart));

// OOP

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    introduce() {
        return "Hi, I'm " + this.name + " and I'm " + this.age + " years old.";
    }
}

const person1 = new Person("Bob", 25);
console.log(person1.introduce());

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    area() {
        return this.width * this.height;
    }
    perimeter() {
        return 2 * (this.width + this.height);
    }
}

const rect = new Rectangle(5, 10);
console.log("Area:", rect.area());
console.log("Perimeter:", rect.perimeter());

class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
    }
    withdraw(amount) {
        if(amount <= this.balance) {
            this.balance -= amount;
        }
    }
    getBalance() {
        return this.balance;
    }
}

const account = new BankAccount("Alice", 100);
account.deposit(50);
account.withdraw(30);
console.log("Balance:", account.getBalance());

class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.isAvailable = true;
    }
}

class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    borrowBook(title) {
        for(let book of this.books) {
            if(book.title === title) {
                book.isAvailable = false;
                return;
            }
        }
    }
    returnBook(title) {
        for(let book of this.books) {
            if(book.title === title) {
                book.isAvailable = true;
                return;
            }
        }
    }
}

const lib = new Library();
const b1 = new Book("Book1", "Author1");
lib.addBook(b1);
lib.borrowBook("Book1");
console.log("Book available after borrow:", b1.isAvailable);
lib.returnBook("Book1");
console.log("Book available after return:", b1.isAvailable);

class Animal {
    makeSound() {
        return "";
    }
}

class Dog extends Animal {
    makeSound() {
        return "Woof!";
    }
}

class Cat extends Animal {
    makeSound() {
        return "Meow!";
    }
}

const dog = new Dog();
const cat = new Cat();
console.log(dog.makeSound());
console.log(cat.makeSound());
