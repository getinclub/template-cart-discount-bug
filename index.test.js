const { calculateCartTotal } = require('./index');

describe('calculateCartTotal', () => {
  it('should calculate total for empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
  });

  it('should calculate total without discount code', () => {
    const cart = [
      { id: 1, name: 'Book', price: 12.99, quantity: 2 },
      { id: 2, name: 'Pen', price: 1.50, quantity: 3 }
    ];
    // 12.99 * 2 + 1.50 * 3 = 25.98 + 4.50 = 30.48
    expect(calculateCartTotal(cart)).toBe(30.48);
  });

  it('should apply 10% discount for SAVE10 code', () => {
    const cart = [
      { id: 1, name: 'Shoes', price: 50.00, quantity: 1 },
      { id: 2, name: 'Socks', price: 10.00, quantity: 2 }
    ];
    // Total: 50 + 20 = 70. 10% discount should be 7, final total = 63.
    // With the bug, it does 70 - 10 = 60.
    expect(calculateCartTotal(cart, 'SAVE10')).toBe(63);
  });

  it('should not apply discount for invalid code', () => {
    const cart = [
      { id: 1, name: 'Shirt', price: 25.00, quantity: 2 }
    ];
    expect(calculateCartTotal(cart, 'INVALID')).toBe(50);
  });
});
