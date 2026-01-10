var Vehicle = /** @class */ (function () {
    function Vehicle(make, model, year) {
        this.make = make,
            this.model = model,
            this.year = year;
    }
    Vehicle.prototype.getDetail = function () {
        console.log("Your vehicle is of the make ".concat(this.make));
        console.log("Your vehicle is of the model ".concat(this.model));
        console.log("Your vehicle was made in the year ".concat(this.year));
    };
    return Vehicle;
}());
var my_car = new Vehicle("Honda", "Civic", 2024);
// console.log(my_car.getDetail())
// Create a new employee called John earning a monthly salary of RM 4500.
// Please log for me his annual salary
var Employee = /** @class */ (function () {
    function Employee(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    Employee.prototype.getAnnualSalary = function () {
        return this.salary * 12;
    };
    return Employee;
}());
var my_employee = new Employee("John", 4500);
var Product = /** @class */ (function () {
    function Product(name) {
        this.name = name;
    }
    Product.prototype.log = function () {
        console.log("Product: ".concat(this.name));
    };
    return Product;
}());
/**
 * Create a class called Student which accepts
 * 1. StudentID which is a public readonly attribute
 * 2. grades: which is a private array of numbers
 *
 * add a getter which returns the average grade of the student
 *
 * add a setter which accepts a grade and adds it to the student grade array
 */
var Student = /** @class */ (function () {
    function Student(name) {
        this.grades = [];
        this.studentID = Math.floor(Math.random() * 100000);
        this.name = name;
    }
    Student.prototype.getAverageScore = function () {
        if (this.grades.length > 0) {
            var total = this.grades.reduce(function (total, grade) { return total + grade; }, 0);
            var length_1 = this.grades.length;
            return total / length_1;
        }
        return 0;
    };
    Student.prototype.addGrade = function (grade) {
        if (grade >= 0 && grade <= 100) {
            this.grades.push(grade);
        }
    };
    return Student;
}());
var student1 = new Student("Alice");
student1.addGrade(95);
student1.addGrade(88);
student1.addGrade(56);
student1.addGrade(78);
student1.addGrade(81);
student1.addGrade(61);
console.log("".concat(student1.name, " has an average score of ").concat(student1.getAverageScore()));
