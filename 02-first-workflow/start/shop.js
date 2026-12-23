const dayjs = require("dayjs");

// Add up the cart: price x quantity for every item.
function cartTotal(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price * item.quantity;
  }
  return total;
}

// Customers have 14 days to return an order.
function returnBy(orderDate) {
  return dayjs(orderDate).add(14, "day").format("YYYY-MM-DD");
}

module.exports = { cartTotal, returnBy };

// Runs only with "npm start", not in the tests.
if (require.main === module) {
  const cart = [
    { name: "Notebook", price: 5, quantity: 2 },
    { name: "Pen", price: 1, quantity: 3 },
  ];
  console.log("Total: $" + cartTotal(cart));
  console.log("Return by: " + returnBy("2027-01-20"));
}
