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