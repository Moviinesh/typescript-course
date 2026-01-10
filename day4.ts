class Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make,
            this.model = model,
            this.year = year
    }

    getDetail(): void {
        console.log(`Your vehicle is of the make ${this.make}`)
        console.log(`Your vehicle is of the model ${this.model}`)
        console.log(`Your vehicle was made in the year ${this.year}`)
    }

}

const my_car = new Vehicle("Honda", "Civic", 2024);

// console.log(my_car.getDetail())


// Create a new employee called John earning a monthly salary of RM 4500.
// Please log for me his annual salary

class Employee {
    public name: string;
    private salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    public getAnnualSalary(): number {
        return this.salary * 12;
    }
}

const my_employee = new Employee("John", 4500);

// console.log(`${my_employee.name}'s annual salary is RM ${my_employee.getAnnualSalary()}`)


interface Loggable {
    log(): void
}

class Product implements Loggable {
    public name: string;

    constructor(name: string) {
        this.name = name
    }

    log(): void {
        console.log(`Product: ${this.name}`)
    }
}

/**
 * Create a class called Student which accepts
 * 1. StudentID which is a public readonly attribute
 * 2. grades: which is a private array of numbers
 * 
 * add a getter which returns the average grade of the student
 * 
 * add a setter which accepts a grade and adds it to the student grade array
 */

class Student {
    public studentID: number
    public name: string
    private grades: number[] = []

    constructor(name: string) {
        this.studentID = Math.floor(Math.random() * 100000)
        this.name = name
    }

    getAverageScore(): number {
        if (this.grades.length > 0) {
            const total = this.grades.reduce((total, grade) => total + grade, 0)
            const length = this.grades.length;
            return total / length;
        }
        return 0;
    }

    addGrade(grade: number): void {
        if (grade >= 0 && grade <= 100) {
            this.grades.push(grade);
        }
    }
}

const student1 = new Student("Alice")
student1.addGrade(95)
student1.addGrade(88)
student1.addGrade(56)
student1.addGrade(78)
student1.addGrade(81)
student1.addGrade(61)

console.log(`${student1.name} has an average score of ${student1.getAverageScore()}`)


