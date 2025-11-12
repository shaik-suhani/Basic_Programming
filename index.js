function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Test examples
console.log(isPrime(5)); // true
console.log(isPrime(10)); // false
