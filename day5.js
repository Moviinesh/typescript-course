var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pending"] = 0] = "Pending";
    OrderStatus[OrderStatus["Shipped"] = 1] = "Shipped";
    OrderStatus[OrderStatus["Delivered"] = 2] = "Delivered";
    OrderStatus[OrderStatus["Canceled"] = 3] = "Canceled";
})(OrderStatus || (OrderStatus = {}));
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "ADMIN";
    UserRole["Editor"] = "EDITOR";
    UserRole["Subscriber"] = "SUBSCRIBER";
    UserRole["Banned"] = "BANNED";
})(UserRole || (UserRole = {}));
var myOrderStatus = OrderStatus.Delivered;
console.log("My order status is: ".concat(myOrderStatus));
var currentUserRole = UserRole.Admin;
console.log(currentUserRole);
var userID;
userID = "USD-12354521132";
console.log("Current user ID is: ".concat(userID));
console.log("User ID is of the type ".concat(typeof (userID)));
userID = 12312;
console.log("User ID has been changed to ".concat(userID));
console.log("User ID is of the type ".concat(typeof (userID)));
var widget = {
    title: "UI Widget mods",
    info: "This is just random information",
    drag: function () { return console.log("Dragging..."); },
    resize: function () { return console.log("Resizing..."); },
};
function printItems(items) {
    if (typeof items === "string") {
        console.log(items);
    }
    else {
        items.forEach(function (item) { return console.log(item); });
    }
}
var purchase = "tomato";
console.log("========================================");
console.log("Single Item");
printItems(purchase);
console.log("========================================");
var shopping_list = ["apple", "banana", "microsoft"];
console.log("========================================");
console.log("List of Items");
printItems(shopping_list);
console.log("========================================");
