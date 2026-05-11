// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const {
  calculateSimpleInterest,
  calculateCompoundInterest,
} = require('./interestCalculations');

const principal = 5000;
const rate = 5;
const time = 2;
const compoundingsPerYear = 4;

const simpleInterest = calculateSimpleInterest(principal, rate, time);

console.log(`Simple Interest: ${simpleInterest.toFixed(2)}`);

const compoundInterest = calculateCompoundInterest(
  principal,
  rate,
  time,
  compoundingsPerYear
);

console.log(`Compound Interest: ${compoundInterest.toFixed(2)}`);
