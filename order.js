function createOrder(item, quantity = 1, status = "pending") {
    return `Order: ${quantity}x  ${item}  ${status}`;

};

console.log(createOrder("Book", 3, "Shipped"));
console.log(createOrder("Mouse", 5));
console.log(createOrder("Monitor")); 
