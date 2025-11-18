//task#1 & task#2
alert("Welcome ! Aayan")
//task#3
alert(5 + 3)
//task#4

alert("5 legal names :\n 1:firstName \n→ Starts with a letter, uses camelCase — perfectly valid. \n 2:_count \n→ Can start with an underscore (_). \n 3:$price \n→ Dollar sign ($) is also allowed at the start of variable names. \n 4:total3 \n→ Can include numbers after the first character. \n 5:user_name \n→ Underscores are allowed anywhere in the name.")
alert("5 illgal names: \n1:3total \n→ Cannot start with a number.\n2:first-name\n→ Hyphens (-) are not allowed — they’re interpreted as the subtraction operator.\n3:var \n→ “var” is a reserved keyword in JavaScript.\n4:for\n Reserved keyword in JavaScript.\n5:user name\nCannot contain spaces.")
//task#5

var first=parseInt(prompt("Please enter any number"))
var operator=prompt("please enter any operator above them ! +,-,*,/")
var no=parseInt(prompt("Please enter one more number"))


if (operator == "+") {
    alert(first + no)
}
else if (operator == "-") {
    alert(first - no)
}
else if (operator == "*") {
    alert(first * no)
}
else if (operator == "/") {
    alert(first / no)
}
else alert("please write correctly")

// //task#6 - a

var number = parseInt(prompt("write a number"))
if (number % 2 == 0)
{alert("the number is even") }
else {alert("the number is odd")}

// //task#6 - b

//pre increment
var num = 4
console.log(++num) //5

//post increment
var num1 = 3
console.log(num1++) //3
console.log(num1) //4

//pre decrement
var num3 = 4
console.log(--num3) //3

//post decrement
var num4 = 3
console.log(num4--) //3
console.log(num4) //2

//task#7

var name = "Aayan"
var LastName = "Ahmed"
alert( name + LastName)

//task#8

var FavColor =prompt("What is your favorite colour?")
alert("A wonderful colour you desided !")


// task#9

var num5 = 11
if(num5 > 10) {
    console.log(true)
}
else {
    console.log(false)
}


// task#10
//  ==
var numCompare = 5
if(numCompare == "5") {
    console.log(true)
}
else {
    console.log(false)
}
//true

//  ===
var numCompare = 5
if(numCompare === "5") {
    console.log(true)
}
else {
    console.log(false)
}
//false

//task#11

var persentage = +prompt ("Enter your persentage.")
if(persentage >= 80) {
        alert ("A")
}
else if (persentage >=60){
 alert("B")
}
else if (persentage >=40){
 alert("C")
}
else {
        alert("YOU ARE FAILD TRY AGAIN !")
}
