function sumEvenNumbers(numbers: number[]): number {
  //Start Coding Here
  let result : number = 0
  for(let i = 0 ; i < numbers.length ; i++)
    if (numbers[i]%2 === 0) {
      result += numbers[i]
    }
  return result
  
  // return numbers.reduce((sum,num) => num%2===0 ? sum+num:sum , 0)
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0
