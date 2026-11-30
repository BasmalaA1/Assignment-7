// Q1:
// var userName = window.prompt('Enter Your Name');
// var age = +window.prompt('Enter Your Age');
// var birthYear = 2026 - age;
// console.log('Hello ' + userName + '! You are ' + age + ' years old and you were born around ' + birthYear);

// Q2:
// var egp = +window.prompt('Enetr The Price EGP');
// var usd = (egp / 47.22).toFixed(2);
// var eur = (egp / 54.35).toFixed(2);
// var gbp = (egp / 61.95).toFixed(2);
// console.log(egp + ' EGP = $' + usd + ' USD, €' + eur + ' EUR, £' + gbp + ' GBP');

// Q3:
// var num = +window.prompt('Enter Number');
// if(num % 2 == 0){
//     console.log(num + ' is an even number')
// }
// else{
//     console.log(num + ' is an odd number')
// };

// Q4:
// var hour = +window.prompt('Enter Number Between 0-23');
// if(hour >= 0 && hour <= 11){
//     console.log('Good morning!')
// }
// else if(hour >= 12 && hour <= 17){
//     console.log('Good afternoon!')
// }
// else{
//     console.log('Good evening!')
// };

// Q5:
// var score1 = +window.prompt('Enter Your Score1');
// var score2 = +window.prompt('Enter Your Score2');
// var score3 = +window.prompt('Enter Your Score3');
// var avg = (score1 + score2 + score3)/3;

// if(avg >= 50){
//     console.log('Average: ' + avg.toFixed(2) +', Status: Pass')
// }else{
//     console.log('Average: ' + avg.toFixed(2) +', Status: Fail')
// };

// Q6:
// var num1 = +window.prompt('Enter The Frist Number');
// var num2 = +window.prompt('Enter The Second Number');
// var operator = window.prompt('Enter Operator (+, -, *, /):');
// switch(operator){
//     case'+':
//     console.log(num1 + ' + ' + num2 + ' = ' + (num1 + num2))
//     break;
//     case'-':
//     console.log(num1 + ' - ' + num2 + ' = ' + (num1 - num2))
//     break;
//     case'*':
//     console.log(num1 + ' * ' + num2 + ' = ' + (num1 * num2))
//     break;
//     case'/':
//     console.log(num1 + ' / ' + num2 + ' = ' + (num1 / num2))
//     break;
//     default:
//     console.log("Invalid operator");
// };

// Q7:
// var num = +window.prompt('Enter Number');
// for(var i = 1 ; i <= 10 ; i++){
//     console.log(num + ' x ' + i + ' = ' + (num*i) + (i < 10 ? '\n' : ''))
// };

// Q8:
// for(var i = 2 ; i <= 10 ; i+=2){
//     console.log(i)
//  };

// Q9:
// var result = 1;
// for (var i = 5 ; i >= 1 ; i--) {
//   result *= i;
// }
// console.log(result);

// Q10:
// var n = 1
// while(n * n <= 50){
//     n++
// }
// console.log(n);

// Q11:
// var num1 = +window.prompt('Enter Number');
// var num2 = +window.prompt('Enter Number');
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// Q12:
// var age = +window.prompt('Enter your age');
// var ticket = window.prompt('Do you have ticket');
// var hasTicket = ticket == 'yes';
// if(age >= 18 || hasTicket == true){
//     console.log('Access granted: true')
// }
// else{
//     console.log('Access granted: false')
// };

// Q13:
// var num1 = +window.prompt('Enter first number');
// var num2 = +window.prompt('Enter second number');
// var num3 = +window.prompt('Enter third number');
// if(num1 > num2){

//     if(num1 > num3){
//         console.log('Largest number is: ' + num1)
//     }
// }
// else if(num2 > num3)
//     {
//         console.log('Largest number is: ' + num2)
//     }
// else{
//         console.log('Largest number is: ' + num3)
//     };

// Q14
// var hrs = +window.prompt('Enter hours worked');
// var hrsRate = +window.prompt('Enter hourly rate');
// if(hrs> 40){
//     console.log('Regular: $' + (40*hrsRate) + ', Overtime: $' + ((hrs-40)*1.5*hrsRate) + ', Total: $' + ((40*hrsRate) + ((hrs-40)*1.5*hrsRate) ))
// }
// else{
//     console.log('Regular: $' + (hrs*hrsRate) + ', Overtime: $0' + ', Total: $' + (hrs*hrsRate))
// };

// Q15:
// var w = +window.prompt('Enter your weight');
// var h = +window.prompt('Enter your heigt');
// var bmi = w / (h*h);
// if(bmi < 18.5){
//     console.log('BMI: ' + bmi.toFixed(2) + ' - Under weight')
// }
// else if(bmi < 25){
//     console.log('BMI: ' + bmi.toFixed(2) + ' - Normal weight')
// }
// else if(bmi < 30){
//     console.log('BMI: ' + bmi.toFixed(2) + ' - Overweight')
// }
// else{
//     console.log('BMI: ' + bmi.toFixed(2) + ' - Obese')
// };

// Q16:
// var amount = +window.prompt('Enter your amount');
// if(amount > 100){
//     console.log('Subtotal: $' + amount + ', Tax: $' + amount*0.10 + ', Discount: $' + amount*0.05 + ', Final: $' + ((amount + amount*0.10) - amount*0.05))
// }
// else{
//     console.log('Subtotal: $' + amount + ', Tax: $' + amount*0.10 +  ', Discount: $0, Final: $' + (amount+(amount*0.10)))
// };

// Q17:
// var operation = window.prompt('Enter operation(1:Balance, 2:Withdraw, 3:Deposit)');
// if(operation == '2' || operation == '3'){
//     var amount = +window.prompt('Enter number of amount');
//    var balance = +window.prompt('Enter number of balance');
// }
// else{
//    var balance = window.prompt('Enter number of balance');
// }
// switch(operation){
//     case'1':
//     console.log('Your balance is: $' + balance)
//     break;
//     case'2':
//     if(amount <=0){
//         console.log('Invalid operator');
//     }
//     else{
//     console.log('Withdrew $' + amount + '. New balance: $' + (balance - amount))
//     }
//     break;
//     case'3':
//     console.log('Deposited $' + amount + '. New balance: $' + ((+amount) + (+balance)))
//     break;
//     default:
//     console.log('error');
// };

// Q18:
// var result = [];
// for(var i = 1 ; i <= 100 ; i++){
//     if(i % 3 == 0){
//         result.push(' Fizz ');
//     }
//     else if(i % 5 == 0){
//         result.push(' Buzz ');
//     }
//     else if(i % 3 == 0 && i % 5 == 0){
//         result.push(' FizzBuzz ');
//     }
//     else{
//         result.push(i);
//     }
// }
// console.log(result.join(' '));

// Q19:
// var rows = +window.prompt('Enter number of rows');
// var result = "";

// for (var i = 1; i <= rows; i++) {
//   for (var j = 1; j <= i; j++) {
//     result += "*";
//   }
//   if (i < rows) {
//     result += "\n";
//   }
// }

// console.log(result);

// Q20:
// var rows = +window.prompt('Enter number of rows');
// var result = "";

// for (var i = 1; i <= rows; i++) {
//   for (var j = 1; j <= rows - i; j++) {
//     result += " ";
//   }
//   for (var x = 1; x <= i; x++) {
//     result += "*";
//   }
//   if (i < rows) {
//     result += "\n";
//   }
// }

// console.log(result);
