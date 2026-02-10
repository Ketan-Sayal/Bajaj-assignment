export const generateFibonacci = (n: number): number[] => {
  if (n === 0) return [];
  if (n === 1) return [0];

  const series: number[] = [0, 1];
  for (let i = 2; i < n; i++) {
    series.push(series[i - 1] + series[i - 2]);
  }
  return series;
};

export const isPrime = (num: number): boolean => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
};

export const filterPrimes = (arr: number[]): number[] => {
  return arr.filter((num) => isPrime(num));
};

export const gcd = (a: number, b: number): number => {
  if (b === 0) return a;
  return gcd(b, a % b);
};

export const calculateHCF = (arr: number[]): number => {
  if (arr.length === 0) return 0;
  return arr.reduce((acc, num) => gcd(acc, num));
};

export const lcmOfTwo = (a: number, b: number): number => {
  return (a * b) / gcd(a, b);
};

export const calculateLCM = (arr: number[]): number => {
  if (arr.length === 0) return 0;
  return arr.reduce((acc, num) => lcmOfTwo(acc, num));
};

export default {
  generateFibonacci,
  isPrime,
  filterPrimes,
  gcd,
  calculateHCF,
  calculateLCM,
  lcmOfTwo,
};
