// 1. Individual Math operations

function absoluteValue(num) {
  return Math.abs(num);
}

function powerCalculation(base, exponent) {
  return Math.pow(base, exponent); // or base ** exponent
}

function squareRoot(num) {
  return Math.sqrt(num);
}

function findMinMax(numbers) {
  return {
    max: Math.max(...numbers),
    min: Math.min(...numbers),
  };
}

function randomIntInRange(min, max) {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

function roundToDecimals(num, decimals) {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
}

// 2. Combined calculator program

function calculator(operation, ...args) {
  switch (operation) {
    case "abs":
      return absoluteValue(args[0]);
    case "pow":
      return powerCalculation(args[0], args[1]);
    case "sqrt":
      return squareRoot(args[0]);
    case "minmax":
      return findMinMax(args[0]);
    case "random":
      return randomIntInRange(args[0], args[1]);
    case "round":
      return roundToDecimals(args[0], args[1]);
    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
}

// 3. Test cases from the prompt

console.log("Abs(-45.67):", calculator("abs", -45.67)); // 45.67
console.log("Pow(5, 3):", calculator("pow", 5, 3)); // 125
console.log("Sqrt(144):", calculator("sqrt", 144)); // 12
console.log("MinMax:", calculator("minmax", [3, 78, -12, 0.5, 27])); // { max: 78, min: -12 }
console.log("Random(1, 50):", calculator("random", 1, 50)); // integer in [1, 50]
console.log("Round(23.67891, 2):", calculator("round", 23.67891, 2)); // 23.68