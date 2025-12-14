

let result = [];

for (let i = 1; i <= 10; i++) {
  result.push(i);
}

console.log(result);


for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}



let fruits = ["Apple", "Banana", "Mango", "Orange"];

fruits.map(fruit => console.log("• " + fruit));




let nums = [2, 4, 6, 8];

let squares = nums.map(num => num * num);

console.log(...squares); 




let countries = ["pakistan", "china", "japan", "turkey"];

let upperCountries = countries.map(country => country.toUpperCase());

console.log(...upperCountries);




for(let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}

