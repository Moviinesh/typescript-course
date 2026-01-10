enum OrderStatus {
    Pending,
    Shipped,
    Delivered,
    Canceled,
}

enum UserRole {
    Admin = "ADMIN",
    Editor = "EDITOR",
    Subscriber = "SUBSCRIBER",
    Banned = "BANNED",
}

let myOrderStatus: OrderStatus = OrderStatus.Delivered

console.log(`My order status is: ${myOrderStatus}`)


let currentUserRole: UserRole = UserRole.Admin
console.log(currentUserRole)



let userID: string | number;
userID = "USD-12354521132"
console.log(`Current user ID is: ${userID}`)
console.log(`User ID is of the type ${typeof (userID)}`)
userID = 12312;
console.log(`User ID has been changed to ${userID}`)
console.log(`User ID is of the type ${typeof (userID)}`)

interface Draggable {
    drag(): void;
    title: string;
}

interface Resizable {
    resize(): void;
    info?: string | string[];
}

type UIWidget = Draggable & Resizable

let widget: UIWidget = {
    title: "UI Widget mods",
    info: "This is just random information",
    drag: () => console.log("Dragging..."),
    resize: () => console.log("Resizing..."),
}

interface PrintItemsProps {

}

function printItems(items: string | string[]) {
    if (typeof items === "string") {
        console.log(items)
    }

    else {
        items.forEach((item) => console.log(item))
    }
}


let purchase = "tomato"
console.log("========================================")
console.log("Single Item")
printItems(purchase)
console.log("========================================")


let shopping_list = ["apple", "banana", "microsoft"]

console.log("========================================")
console.log("List of Items");
printItems(shopping_list)
console.log("========================================")
