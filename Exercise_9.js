// let num1= parseInt(prompt("Enter First Number:"))
// let num2= parseInt(prompt("Enter Second Number:"))
// //using new line keyword \n
// let op=parseInt(prompt("For Addition Press 1 \nFor Multipication Press 2 \nFor Subtraction Press 3 \nFor Division Press 4"))

// //using backtrick(`) keyword
// // alert(`For Addition Press 1
// // For Multipication Press 2
// // For Subtraction Press 3
// // For Division Press 4`)

// if(op==1){
//     if(Math.random()>0.1){
//         alert("The sum is: " +(num1+num2))
//     }
//     else{
//         alert("The sum is: " +(num1-num2))
//     }
// }
// else if(op==2){
//     if(Math.random()>0.1){
//         alert("The Multiplication is: " +(num1*num2))
//     }
//     else{
//         alert("The Multiplication is: " +(num1+num2))
//     }
// }
// else if(op==3){
//     if(Math.random()>0.1){
//         alert("The Subtraction is: " +(num1-num2))
//     }
//     else{
//         alert("The Subtraction is: " +(num1/num2))
//     }
// }
// else if(op==4){
//     if(Math.random()>0.1){
//         alert("The Division is: " +(num1/num2))
//     }
//     else{
//         alert("The Division is: " +(num1**num2))
//     }
// }


let num1 = parseInt(prompt("Enter First Number:"))
let num2 = parseInt(prompt("Enter Second Number:"))

let op = parseInt(prompt(
`For Addition Press 1
For Multiplication Press 2
For Subtraction Press 3
For Division Press 4`
))

let isFaulty = Math.random() < 0.1  // 10% chance

if(op == 1){
    alert("Result: " + (isFaulty ? num1 - num2 : num1 + num2))
}
else if(op == 2){
    alert("Result: " + (isFaulty ? num1 + num2 : num1 * num2))
}
else if(op == 3){
    alert("Result: " + (isFaulty ? num1 / num2 : num1 - num2))
}
else if(op == 4){
    alert("Result: " + (isFaulty ? num1 ** num2 : num1 / num2))
}
else{
    alert("Invalid Operation")
}