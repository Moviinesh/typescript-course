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
function multiply(a:number,b:number):number{
    return a * b;
}

function divide(a:number,b:number):number{
    return a / b;
}

function subtract(a:number,b:number):number{
    let difference: number=a-b;
    if (difference < 0){
        difference = b-a
    }
    return difference
}


console.log(subtract(2,8))

  // Set this function that it greets the person by first name if only the first name is provided
  // Or greets someone by first name and last name if both are provided and calculates the person's
  // age even though they might have not provided their year of birth


function greet (firstname:string, lastname?:string, age:number = 20){
    console.log("Hello " + firstname + lastname + ". You are " + age + " years old.")
}

greet("Movii")