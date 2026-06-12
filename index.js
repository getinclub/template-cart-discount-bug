// CHALLENGE: There is a bug in the calculateCartTotal function.
// It is supposed to calculate the total price of the items in the cart and apply
// a 10% discount if the discountCode is 'SAVE10'.
// However, the current code subtracts a flat $10 instead of 10%.
// Fix the bug so the tests pass!

function calculateCartTotal(cart, discountCode) {
  if (!cart || cart.length === 0) {
    return 0;
  }

  let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (discountCode === 'SAVE10') {
    // BUG: Subtracts a flat 10 instead of 10% (0.10)
    total = total - 10;
  }

  return Math.round(total * 100) / 100;
}

module.exports = { calculateCartTotal };
