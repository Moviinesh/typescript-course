/*
Create for me typescript functions with their doc comments to:
- multply two numbers
- divide two numbers
- subtract the largest number from the smallest and always return a positive answer
*/
/**
 *
 *
 */
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    return a / b;
}
function subtract(a, b) {
    var difference = a - b;
    if (difference < 0) {
        difference = b - a;
    }
    return difference;
}
console.log(subtract(2, 8));
// Set this function that it greets the person by first name if only the first name is provided
// Or greets someone by first name and last name if both are provided and calculates the person's
// age even though they might have not provided their year of birth
function greet(firstname, lastname, age) {
    if (age === void 0) { age = 20; }
    console.log("Hello " + firstname + lastname + ". You are " + age + " years old.");
}
greet("Movii");
