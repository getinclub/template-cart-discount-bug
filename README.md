# Challenge: The Cart Discount Bug

Welcome to your GetIn Club Sandbox!

## The Scenario
The checkout team built a function called `calculateCartTotal` in `index.js`. It calculates the total price of items in the cart and is supposed to apply a 10% discount if the promo code is `SAVE10`.

However, customers are getting incorrect discount amounts! For cart values other than $100, the discount applied is wrong.

## Your Task
1. Look at `index.js` and find the bug.
2. Fix the bug so that `SAVE10` correctly applies a 10% discount on the total cart price instead of a flat $10 discount.
3. Commit your changes and push them to a new branch.
4. Open a Pull Request against the `main` branch.

Our automated CI/CD pipeline will grade your Pull Request instantly!
