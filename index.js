
//1-
// var x = window.prompt('Enter your num')
// console.log (x);



//2-
// var x = window.prompt('Enter your num')
// x= +x
// if (x%3==0 && x%4==0) {
//     console.log('yes')
// }else
// console.log ('No');




//3-
// var x = window.prompt('Enter your fnum')
// var y = window.prompt('Enter your snum')
// x= +x
// y= +y
//     if (x>y) {
//     console.log(x)
// }else
// console.log (y);


//4-
// var x = window.prompt('Enter your num')
// x= +x
// if (x>0) {
//     console.log('Postive')
// }else if (x==0) {
//     console.log('Zero')
// }
// console.log ('negative');





//5-
// let a = +window.prompt("Enter first number:");
// let b = +window.prompt("Enter second number:");
// let c = +window.prompt("Enter third number:");
// var max = a;
// if (b > max) {
//   max = b;
// }
// if (c > max) {
//   max = c;
// }
// var min = a;
// if (b < min) {
//   min = b;
// }
// if (c < min) {
//   min = c;
// }
// console.log('max :'+max);
// console.log('min :'+min);



//6-
// var x = window.prompt('Enter your Num')
// if (x%2==0) {
//     console.log('even')
// }else{
//     console.log('odd')
// }




//7-
// var x = window.prompt('Enter your char');
// x = x.toLowerCase();

// if (x === 'a' || x === 'e' || x === 'i' || x === 'o' || x === 'u') {
//     console.log('vowel');
// } else {
//     console.log('consonant');




//8-
// var x = window.prompt('Enter your num')
// x= Number(x);
// for (let i = 1; i <= x; i++) {
//     console.log(i);
// }





//9-
// var x = window.prompt('Enter your num')
// x= Number(x);
// for (let i = 1; i <= x; i++) {
//     console.log(i)
// }










// 10-
// var x = window.prompt('Enter your num')
// x= Number(x);
// for (let i = 1; i <= 12; i++) {
//     console.log(x*i)
// }



//11-
// var x = window.prompt('Enter your num')
// x= Number(x);
// for (let i = 1; i <= x; i++) {
//     if (i%2==0) {
//         console.log(i);
//     }
// }








// 12-
// var x = window.prompt('Enter you fnum')
// var y = window.prompt('Enter you snum')
// console.log(x**y)





// 13-
// var x = window.prompt('Enter you isub')
// var y = window.prompt('Enter you iisub')
// var a = window.prompt('Enter you iiihsub')
// var b = window.prompt('Enter you ivsub')
// var s = window.prompt('Enter you vsub')
// var total = +a + +b + +s + +x + +y
// var avreg = total/5
// var percentage = total *100 / 500
// console.log('Total:'+ total)
// console.log('avreg:'+ avreg)
// console.log('percentage:'+ percentage +'%')







// 14-
// var month = +prompt("Enter month number (1-12):");
// if (
//   month === 1 || month === 3 || month === 5 ||
//   month === 7 || month === 8 || month === 10 || month === 12
// ) {
//   console.log("days in month: 31");
// } else if (
//   month === 4 || month === 6 || month === 9 || month === 11
// ) {
//   console.log("days in month: 30");
// } else if (month === 2) {
//   console.log("days in month: 28");
// } else {
//   console.log("invalid month number");
// }




//15-
// var x = window.prompt('Enter you Physics grad')
// var y = window.prompt('Enter you Computer grad')
// var a = window.prompt('Enter you Mathematics grad')
// var b = window.prompt('Enter you Biology grad')
// var s = window.prompt('Enter you Chemistry grad')
// var total = +a + +b + +s + +x + +y
// var percentage = total *100 / 500
// var grad;
// if (percentage>=90) {
//     grad='A'
// }
// else if (percentage>=80) {
//     grad='B'
// }
// else if (percentage>=70) {
//     grad='C'
// }
// else if (percentage>=60) {
//     grad='D'
// }
// else if (percentage>=40) {
//     grad='E'
// }
// else {
//     grad='F'
// }
// console.log('Total:'+ total)
// console.log('percentage:'+ percentage +'%')
// console.log('Grad:'+ grad)




// 16-
// var month = +window.prompt("Enter month number (1-12):");
// switch (month) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     console.log("days in month: 31");
//     break;
//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("days in month: 30");
//     break;
//   case 2:
//     console.log("days in month: 28");
//     break;
//   default:
//     console.log("invalid month number");
//     break;
// }






//17-
//  var x = window.prompt('Enter your char')
//  x = x.toLowerCase();
//  switch (x) {
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//         console.log('vowel');
//         break;
//     default:
//         console.log('consonant');
//         break;
// }




// 18-
// var a = +window.prompt("Enter first number:");
// var b = +window.prompt("Enter second number:");
// switch (true) {
//   case (a > b):
//     console.log("Maximum: " + a);
//     break;
//   case (b > a):
//     console.log("Maximum: " + b);
//     break;
//   default:
//     console.log("Both numbers are equal");
//     break;
// }





// 19-
// var a = +window.prompt("Enter first number:");
// switch (true) {
//   case (a % 2 == 0):
//     console.log('even');
//     break;
//   default:
//     console.log("odd");
//     break;
// }




//20-
// var a = +window.prompt("Enter first number:");
// switch (true) {
//   case (a > 0):
//     console.log('Postive');
//     break;
//   case (a < 0):
//     console.log('Negative');
//     break;
//   default:
//     console.log("Zero");
//     break;
// }





//21-
    // var a = +window.prompt("Enter first number:")
    // var b = +window.prompt("Enter second number:");
    // var op = window.prompt("Enter the operation (+,*,-,/");
    // switch (op) {
    //     case '+':
    //         console.log(a+b)
    //         break;
    //     case '-':
    //         console.log(a-b)
    //         break;
    //     case '*':
    //         console.log(a*b)
    //         break;
    //     case '/':
    //          if (b==0) {
    //             console.log('error')
    //         }
    //         else
    //         console.log(a/b)
    //         break;
    //     default:
    //         console.log("Invalid operation!");
    //         break;
    // }



