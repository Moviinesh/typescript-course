// Without Generics

function Identity(arg: any): any {
    return arg
}

let output = Identity("Joseph")
console.log(output)


function Identity2<T>(arg: T): T {
    return arg
}

let output1 = Identity2("Microphone")
let output2 = Identity2(3)
let output3 = Identity2(true)

console.log(output1, output2, output3)

interface Lengthwise {
    length: number
}

function loggingIdentity<T extends Lengthwise>(arg: T): T {
    console.log(arg.length)
    return arg
}

loggingIdentity("welcome")
loggingIdentity([1, 2, 3, 4, 5])


function getFirstElement<T>(arr: T[]): T | undefined {
    return arr.length > 0 ? arr[0] : undefined
}

const numbers = [10, 20, 30, 40]
const firstNum = getFirstElement(numbers)
console.log(`The first number in the list is ${firstNum}`)

const items = ["Apple", "Banana", "Microsoft"]
const firstValue = getFirstElement(items)
console.log(`The first item in this list is ${firstValue}`)

const emptyList: any = []
const firstNum2 = getFirstElement(emptyList)
console.log(`The first item in this list is ${firstNum2}`)