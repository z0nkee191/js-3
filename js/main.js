"use strict"

const result= 5+5+'5';
console.log(result);
console.log(typeof result);

const email = "dudaryaroslav42@gmail.com";
const emailLength = email.length;
const emailAt = email.includes("@");
console.log(email + " length of email -> " + emailLength + " does email have a dog? -> " + emailAt);

const my = "my ";
const name = "name ";
const is = "is ";
const fullName = my + name + is + 'Viktor';
console.log(fullName);

const userName = prompt("enter your name").trim();
const payment = 3000;
alert(`hello, ${userName}! you have debts in ${payment}`);