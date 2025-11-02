// javascript intro...Variables & Data Types:
/*let name = "Kaviya";
const age = 21;
var isStudent = true;
console.log(name,age,isStudent);
// Operators:
let a = 10, b = 5;
console.log(a + b); // 15
console.log(a > b); // true
//Conditional Statements 
let mark = 80;
if (mark >= 1000) {
  console.log("Pass");
} else {
  console.log("Fail");
}

let value=30;
if(value==30){
  console.log("They are equal: "+value);
}
 else{
  console.log("They are not equal:"+value)
}*/``
//Loops
for (let i = 1; i <= 5; i++) {
  console.log("Number:", i);
}
for(let k=0;k<=5;k++){
  var num=k+2;
  console.log("number",num)
}
for(let even=1;even<=20;even++){
  if(even%2==0){
console.log(even);
  }
}
for(let even=1;even<=15;even++){
  if(even%2!=0){
console.log(even);
  }
}
 var value = 0;
for(let e = 1; e <= 10; e++) {
  value = value + e;
}
console.log(value);

for(let e=10;e>=1;e--){  
console.log(e);
}

var value=7;
for(let j=1;j<=10;j++){
  let mul;
  mul=value*j;
  console.log(j,"*",value,"=",mul);
}
var value=1;
for(let i=7;i>=1;i--){
  value=value*i;
}
console.log(value)

let n=1234;
let sum=0;
for(let temp=n;temp>0;temp=Math.floor(temp/10)){
  let digit=temp%10;
  sum+=digit;
}
console.log(sum);
//Functions
/*function greet(name) {
  return "Hello " + name;
}
console.log(greet("Kaviya"));
//Arrays
let fruits = ["Apple", "Mango", "Banana"];
console.log(fruits[1]); // Mango
fruits.push("Orange");
console.log(fruits);
//Objects
let student = {
  name: "Kaviya",
  age: 21,
  dept: "CSE"
};
console.log(student.name);
//Mini Task: Console Calculator
let x = 10, y = 5;
console.log("Add:", x + y);
console.log("Sub:", x - y);
console.log("Mul:", x * y);
console.log("Div:", x / y);*/
