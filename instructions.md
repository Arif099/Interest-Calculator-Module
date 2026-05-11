**Objective:** Create a simple program that calculates simple interest and compound interest using functions in a separate module, using `module.exports`.

## Steps

Create a new module (interestCalculations.js) with the following code:

1. Define a function called `calculateSimpleInterest` that takes three parameters: `principal`, `rate`, and `time`.
```javascript
function calculateSimpleInterest(principal, rate, time) {
```

2. Inside the function, calculate simple interest using the formula `simpleInterest = (principal * rate * time) / 100`.
```javascript
  const simpleInterest = (principal * rate * time) / 100;
  return simpleInterest;
}
```

3. Define another function called `calculateCompoundInterest` that takes four parameters: `principal`, `rate`, `time`, and `compoundingsPerYear`.
```javascript
function calculateCompoundInterest(principal, rate, time, compoundingsPerYear) {
```

4. Inside the function, calculate compound interest using the formula `compoundInterest = principal * (1 + rate / (compoundingsPerYear * 100)) ** (time * compoundingsPerYear) - principal`.
```javascript
  const compoundInterest = principal * (1 + rate / (compoundingsPerYear * 100)) ** (time * compoundingsPerYear) - principal;
  return compoundInterest;
}
```

5. Use `module.exports` to export the two functions.
```javascript
module.exports = {
  calculateSimpleInterest,
  calculateCompoundInterest
};
```

In the main file (index.js), write the following code:

1. Import `calculateSimpleInterest` and `calculateCompoundInterest` functions from `interestCalculations.js` using `require`.
```javascript
const { calculateSimpleInterest, calculateCompoundInterest } = require('./interestCalculations');
```

2. Set some example values for `principal`, `rate`, `time`, and `compoundingsPerYear`.
```javascript
const principal = 5000;
const rate = 5;
const time = 2;
const compoundingsPerYear = 4;
```

3. Call `calculateSimpleInterest` with example values and store the result in a variable named `simpleInterest`.
```javascript
const simpleInterest = calculateSimpleInterest(principal, rate, time);
```

4. Use `console.log` to output the result using a template literal.
```javascript
console.log(`Simple Interest: ${simpleInterest.toFixed(2)}`);
```

5. Call `calculateCompoundInterest` with example values and store the result in a variable named `compoundInterest`.
```javascript
const compoundInterest = calculateCompoundInterest(principal, rate, time, compoundingsPerYear);
```

6. Use `console.log` to output the result using a template literal.
```javascript
console.log(`Compound Interest: ${compoundInterest.toFixed(2)}`);
```

## Expected Outputs

```
Simple Interest: 500.00
Compound Interest: 515.62
```

<details>
<summary>Full Code</summary>

**interestCalculations.js**
```javascript
function calculateSimpleInterest(principal, rate, time) {
  const simpleInterest = (principal * rate * time) / 100;
  return simpleInterest;
}

function calculateCompoundInterest(principal, rate, time, compoundingsPerYear) {
  const compoundInterest = principal * (1 + rate / (compoundingsPerYear * 100)) ** (time * compoundingsPerYear) - principal;
  return compoundInterest;
}

module.exports = {
  calculateSimpleInterest,
  calculateCompoundInterest
};
```

**index.js**
```javascript
const { calculateSimpleInterest, calculateCompoundInterest } = require('./interestCalculations');

const principal = 5000;
const rate = 5;
const time = 2;
const compoundingsPerYear = 4;

const simpleInterest = calculateSimpleInterest(principal, rate, time);
console.log(`Simple Interest: ${simpleInterest.toFixed(2)}`);

const compoundInterest = calculateCompoundInterest(principal, rate, time, compoundingsPerYear);
console.log(`Compound Interest: ${compoundInterest.toFixed(2)}`);
```
</details>