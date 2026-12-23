const test = require("node:test");
const assert = require("node:assert");
const { cartTotal, returnBy } = require("./shop.js");

test("the total uses price x quantity", () => {
  const cart = [
    { name: "Notebook", price: 5, quantity: 2 },
    { name: "Pen", price: 1, quantity: 3 },
  ];
  assert.strictEqual(cartTotal(cart), 13);
});

test("an empty cart costs 0", () => {
  assert.strictEqual(cartTotal([]), 0);
});

test("customers can return an order for 14 days", () => {
  assert.strictEqual(returnBy("2027-01-20"), "2027-02-03");
});
