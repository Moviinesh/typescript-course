// Without Generics
function Identity(arg) {
    return arg;
}
var output = Identity("Joseph");
console.log(output);
function Identity2(arg) {
    return arg;
}
var output1 = Identity2("Microphone");
var output2 = Identity2(3);
var output3 = Identity2(true);
console.log(output1, output2, output3);
function loggingIdentity(arg) {
    console.log(arg.length);
    return arg;
}
loggingIdentity("welcome");
loggingIdentity([1, 2, 3, 4, 5]);
function getFirstElement(arr) {
    return arr.length > 0 ? arr[0] : undefined;
}
var numbers = [10, 20, 30, 40];
var firstNum = getFirstElement(numbers);
console.log("The first number in the list is ".concat(firstNum));
var items = ["Apple", "Banana", "Microsoft"];
var firstValue = getFirstElement(items);
console.log("The first item in this list is ".concat(firstValue));
var emptyList = [];
var firstNum2 = getFirstElement(emptyList);
console.log("The first item in this list is ".concat(firstNum2));
