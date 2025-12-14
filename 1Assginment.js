       
// ...ASSGINMENT: 01...
////.....Question: 01...////

// let studentName = prompt("Enter Student Name:");
// let subject1 = Number(prompt("Enter Subject 1 Marks:"));
// let subject2 = Number(prompt("Enter Subject 2 Marks:"));
// let subject3 = Number(prompt("Enter Subject 3 Marks:"));
// let testDate = prompt(`Enter Date of Test (in "03-25-2024" format):`);


// console.log("Student Name:", studentName);
// console.log("Subject 1 Marks:", subject1);
// console.log("Subject 2 Marks:", subject2);
// console.log("Subject 3 Marks:", subject3);
// console.log("Date of Test:", testDate);

      /////Question: 02///////

// let studentName = prompt("Enter Student Name:");
// let subject1 = Number(prompt("Enter Subject 1 Marks:"));
// let subject2 = Number(prompt("Enter Subject 2 Marks:"));
// let subject3 = Number(prompt("Enter Subject 3 Marks:"));


// let total = subject1 + subject2 + subject3;

// let percentage = (total / 300) * 100;

// percentage = percentage.toFixed(2);

// console.log("Student Name:", studentName);
// console.log("Total Marks:", total);
// console.log("Percentage:", percentage + "%");

        /////Question: 03///////

// let subject1 = Number(prompt("Enter Subject 1 Marks:"));
// let subject2 = Number(prompt("Enter Subject 2 Marks:"));
// let subject3 = Number(prompt("Enter Subject 3 Marks:"));


// let highest = Math.max(subject1, subject2, subject3);
// let lowest = Math.min(subject1, subject2, subject3);

// console.log("Highest Marks:", highest);
// console.log("Lowest Marks:", lowest);


// let rollNumber = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
// console.log("Random Roll Number:", rollNumber);

// let randomNum = parseFloat(prompt("Enter any number for rounding methods:"));

// console.log("Original Number:", randomNum);
// console.log("Math.round():", Math.round(randomNum));
// console.log("Math.floor():", Math.floor(randomNum));
// console.log("Math.ceil():", Math.ceil(randomNum));

//.....Question: 04...////

// let userInput = prompt('Enter Date of Test (in "03-25-2024" format):');


// let testDate = new Date(userInput);

// 4
// let day = testDate.getDate();           
// let month = testDate.getMonth() + 1;  
// let year = testDate.getFullYear();   


// let weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// let weekdayName = weekdays[testDate.getDay()]; 


// console.log("Day of Test:", day);
// console.log("Month:", month);
// console.log("Year:", year);
// console.log("Weekday Name:", weekdayName);


////....Question: 05.../////


let studentName = "fatima";

// console.log("fatima Length:", studentfatima.length);
console.log("Uppercase:", studentName.toUpperCase());
console.log("Lowercase:", studentName.toLowerCase());

console.log("Name with dashes:", studentName.replace(/ /g, "-"));

console.log("Position of letter 'a':", studentName.search("a"));

///.......Question: 06..../////

let studentfatima = "fatima";
let subject1Marks = 78;
let subject2Marks = 85;
let subject3Marks = 90;

let totalMarks = subject1Marks + subject2Marks + subject3Marks;
let percentage = ((totalMarks / 300) * 100).toFixed(2);

let highestMarks = Math.max(subject1Marks, subject2Marks, subject3Marks);
let lowestMarks = Math.min(subject1Marks, subject2Marks, subject3Marks);

let rollNumber = Math.floor(Math.random() * 1000) + 1;

let testDate = new Date("03-25-2024");
let day = testDate.getDate();
let month = testDate.getMonth() + 1;
let year = testDate.getFullYear();


let nameLength = studentName.length;
let nameUpper = studentName.toUpperCase();
let nameLower = studentName.toLowerCase();
let formattedName = studentName.replace(/ /g, "-");
let searchResult = studentName.search("a");


console.log("Student Name:", studentName);
console.log("Formatted Name:", formattedName);
console.log("Total Marks:", totalMarks);
console.log("Highest Marks:", highestMarks);
console.log("Lowest Marks:", lowestMarks);
console.log("Percentage:", percentage + "%");
console.log("Random Roll Number:", rollNumber);
console.log("Test Date:", `${day}-${month}-${year}`);
console.log("Name Length:", nameLength);
console.log("Uppercase Name:", nameUpper);
console.log("Lowercase Name:", nameLower);
console.log("Position of letter 'a':", searchResult);









