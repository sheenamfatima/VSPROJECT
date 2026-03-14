//Reverse a string taken from console.

import { log } from "console";
import PromptSync from "prompt-sync";
import { CLIENT_RENEG_LIMIT } from "tls";

//import { log } from "console";

//import promptSync from 'prompt-sync';

// const prompt = promptSync()

// const inputString = prompt("Enter a string to reverse: ");

const string = "This is a string to reverse"

function reverse(str :string)
{
   const rev = str.split("").reverse().join("")
   console.log(rev);
}

reverse(string);

//Find max num in an array

const arr = [22,12,45,22,3699]

function findmax(arr :number[])
{
    
    let max = arr[0];
    for (let i = 0; i < arr.length; i++){
        if (arr[i]> max)
        {
        max = arr[i]
       
    }

    
}
 console.log(max)
}

findmax(arr);

//swap string

let str1 = 'Sheenam';
let str2 = 'fatime'
 let temp : string;

 temp = str1;
 str1= str2;
 str2 = temp;

 console.log("after swar:",str1, str2)

 //palindrome

 let str = 'Madame';

 function palindrome(str: string)
{
    const rev = str.toLowerCase().split("").reverse().join("")
    if (rev==str.toLowerCase())
    {
        console.log("It is a palindrome")
    }
    else{
        console.log("It is not a palindrome")
    }
}

palindrome(str)

//Remove duplicates from an array

const arr1 = [1,2,4,5,6,1,3,4]

function removeduplicate(Arr: number[]){
 
     const newarr1 =  new Set(Arr)
     console.log(newarr1);
}

removeduplicate(arr1)

//
function printNumbers(n: number): void {
  if (n <= 100) {
    console.log(n);
    printNumbers(n + 1);
  }
}

printNumbers(1);



function add(a1 : number, b : number , c ? :number) {

    if (c === undefined){
        return (a1+b)
    }
    else{
        return (a1+b+c)
    }
}

console.log(add(2,3,4))
console.log(add(2,4))


console.log("****************************")

// var, let and const
console.log(a);

var a = 10;
var a = 20; // it allows redeclaration.

function test(){
    
    console.log(a);
    var a ;
}

test();

let a1 = 10;
//let a1 = 20 //cannot redeclare.

if(true){

    let b : number
    console.log(b);
    
    
}

console.log(a1);

const a2 = 10;
//const a2 = 20;
 if (true)
 {
    const a3 = 5;
    console.log(a3)
 }

 console.log(a2)

 //
  let n = 10
  let b = "10"

if (n === b)
{
    console.log("True")
}
else{
    console.log("False")
}

//

const num = parseInt("Enter a number:")
console.log(num)

let data : any = 0
if(data === 0 || data === "" || data === null || data === undefined)
{ 
   console.log(Boolean(data))

}
else{
    console.log("It is truthy")
}



// Primitive and Non -primitive data types
//primitive - string, number,booleaan, null, undefined, any, void (function which does not return anything)
// Non primitive are arrays, string, objects and functions.

//string 

let str11 = 
`ABD
 EFG
 HIJ`

console.log(str11)

let c = 100

console.log(`The value of c is ${c}`)

//conditional statements

// if statement //works on true or false condition.

let d : number

if(d = 10)
{
    console.log("This is true")
}

///if else statement - 

let d2 = 100
if(d2 <0)
{
    console.log("entered in if block")
}
else{
    console.log("entered in else block")
}

//if else if statement -

let d3= 10

if (d3 <0)
{
    console.log("entered 1st in if block")
}
else if ( d3 > 0)
{
    console.log("entered 2nd if block")
}
else{
    console.log("Entered in else block")
}

console.log("****************************")

//switch case statement

for (let i = 0; i<= 7; i++)
{
switch(i){
    case 0:
        console.log("Monday")
        break;
    case 1: 
    console.log("Tuesday")
        break;
    case 2: 
    console.log("Wednesday")
        break;
    case 3: 
    console.log("Thursday")
        break;
    case 5: 
    console.log("Friday")
        break;
    case 6: 
    console.log("Saturday")
        break;
    case 7: 
    console.log("Sunday")
        break;
}
}


// ternary operator ? :

let e = 10;

 console.log(e<100? true : false)


 // Loops

 //for loop

 // remove dupicate from an array-

 let arry = [1,1,2,3,4,5,5,5,6,3,2]

function removedup(arry : number[]) {

     //num 1 = 1
    let emptyarry: number[] = [];

 for (let i = 0; i< arry.length;i++)
{
  
        if(!emptyarry.includes(arry[i]))
        {
            emptyarry.push(arry[i]);
        }

 }
 console.log(emptyarry)
}

removedup(arry)

let newarry2 = new Set(arry)
console.log(newarry2)





console.log("******************************")
let abc = [1,2,3,45,6,7,11,9]

console.log(abc.indexOf(11))

//most frequent character in a string using for loop

// let orgstr = 'aabbbc'
// function freqchar(orgstr: string)
// {
    
     
// }


// freqchar(orgstr)

//find duplicate values in an array.

let originalarry = [1,2,3,4,5,6,7,8,9,1,2,3]

function duplicatevalueinarray(originalarry: number[]){
   let emptyarry3: number[] = [];
   //emptyarry3.push(originalarry[0])

    for (let i=0; i< originalarry.length;i++ )
    {
        //  let emptyarry3: number[] = [];
        //  emptyarry3.push(originalarry[0])
        for(let j = i+1; j<originalarry.length;j++)
        {
        if(originalarry[i] == originalarry[j])
        {
            emptyarry3.push(originalarry[i])
            
        }
    }


}
      console.log("I AM HERE Did it ran?", emptyarry3)   
    }

    duplicatevalueinarray(originalarry)

console.log("******************************************")

let oarry: string[]|number[] = ["Shn","ab",2,4,6,7,8,2,5,"Shn","apple","banana,",5]

function dupanyelement(oarry : number[]| string[]){

    const resultarry : number[]|string[] = [];

    for(let i = 0; i<oarry.length ; i++)
    {
        for(let j = i+1 ; j<oarry.length ; j++)
        {
            if(oarry[i] == oarry[j])
            {
                resultarry.push(oarry[i])
                break;
            }
        }
    }
    console.log(resultarry)
}

dupanyelement(oarry)

//array flatten

function flattenDeep<T>(arr: any[]): T[] {
  return arr.reduce((acc, val) => {
    return acc.concat(Array.isArray(val) ? flattenDeep(val) : val);
  }, [] as T[]);
}

const deepNestedArr: (number | number[])[] = [1, [2, [3, [4, 5]]], 6];
const flattened = flattenDeep<number>(deepNestedArr);
// Result: [1, 2, 3, 4, 5, 6]
console.log(flattened);

flattenDeep(deepNestedArr)

//1. Named Functions
//a. Parameterized and non returning function.

function pnr(ac: number, bc : number):void{
    let cc = ac + bc;
    console.log(cc)
}

pnr(2,4)


//b. parameterized and returning functions

function pnrf(as: number, af: number): number{
    return as+af
}

let cf = pnrf("22",44)
console.log(cf)

//flatten an array

const nestedarry = [1, 3,[4,5,6,[6.1,6.2,6.3]],7,8,[8,9,10],10]
const flattenarry = nestedarry.flat(Infinity)
console.log(flattenarry)

//================================================

let qq: any = "shnm"
qq = 10

console.log(qq.length)

let ww: unknown = 'hjh'

ww = [110,20,20]

console.log( "abb",new Set(ww))

console.log("***********************************************")

//Default Parameters


function defaultparam(dd: number, ee: string = "Sheenam"){
    console.log(dd);
    console.log(ee);
}

defaultparam(10)
defaultparam(20,"Fatima")

//optional parameters

function optionalparam(ff: number , gg ?: string){

    if(typeof gg == undefined)
            {
        console.log(`No value for gg, only ff is provide ${ff}`)
    }
    else{
        console.log(ff,gg)
    }
}

optionalparam(22,"sheenam")
optionalparam(11)

//rest parameters

function restparam(aaa:number, bbb: string, ...ccc){
    console.log(aaa);
    console.log(bbb);
    console.log(ccc); 
}

restparam(1,"sheenam",2,3,4,5,6,7,8,9)


//callback function

 function add2(a: number, func: Function){

    console.log(a + func(5,10))
 }

 add2(10, function(x: number, y:number)
 {
    return x+y;
 })


 function callbacksample(a: Function){
    console.log(`I am calling function and ${a()}`);
 }

 callbacksample(function(){
    console.log("I am the callback function");
 })


 //arrow function

 const arrowfunc = (ac: number, bc: number) =>  ac+bc

 console.log(arrowfunc(5,3))

 //arrays

 let arry12 = [1,"sheenam", [1,3,4,5], "Fatima",[1,2,[3,4,5]]]

 let flatary = arry12.flat(Infinity)
    console.log(flatary)
    console.log(flatary.length)
    console.log(arry12.length)


    let arry09 = [1,2,3,4,5,6,7,7,8,0]

    for(let i = 0; i< arry09.length ; i++)
    {
        console.log(arry09[i])
    }

    for (let abc of arry09){
        console.log(abc)
    }


    console.log("*******************************************")

   
//    let numberinput =  PromptSync();
   
//    let inputnum = numberinput("Enter a number:")

//    console.log(`your number is ${inputnum}`);

//    let stringinput = PromptSync();

//    let yourstring = stringinput("Enter your name:")

//    console.log(`Your name is ${yourstring} and your age is ${inputnum}`)

//    console.log("Sum of inputnum and 20 is:", Number(inputnum) + 20)

//    //check if the input string is a palindrome.

//    let prompt = PromptSync();

//    let userinput = prompt("Enter any input to check if it's a palindrome:")

//    let inputvalue = userinput.split("").reverse().join("");

//    if (userinput === inputvalue)
//    {
//     console.log(`It is palindrome`);
//    }else{
//     console.log("Given input is not a palindrome")
//    }

   let arry1 = new Array(1,2.2,3,4,6,8)

   console.log(arry1)

   for(let element of arry1)
   {
    console.log(element)
   }

   let arry2 : any = [1,2,4,56,7,8,0]
   arry2.push("Sheenam",2,4,5,6)
   for (let ni of arry2)
   {
     
    console.log(ni);

    
   }


   //unshift() method

   let arry4: any = [1,2,3,4,5,6,7]
  console.log("original", arry4)
   arry4.unshift(1,2,3,4,5)

   console.log("unshift",arry4)

   arry4.push("Sh","gg",1,4,5,6)

    console.log("push",arry4)

    arry4.shift();

    console.log("shift", arry4)


    //splice

    let arry5 = ["SHen",1,4,5,6,7,"qq"]

    arry5.splice(2,0,2,1,3,4,56,6,[11,22])

    console.log(arry5);

    let arry6 = [1,2,3,45,7,7,7,8,9,0,8]

    function removeduplicateval(arry: number[]){
        let mptary: number[] = [];
        mptary.push(arry[0]);
         //take empty arry initiate it with first element or array and then compare it with original array and if matches 
        for (let i = 0; i<arry6.length;i++)
        {
            if(!mptary.includes(arry[i]))
            {
                mptary.push(arry[i])
                
            }
            
        }
   console.log(mptary);
        }

removeduplicateval(arry6)

//slice() method

let arry7 = [10,20,30,40,50,60,70]

console.log(arry7.slice(2,5))

console.log(arry7.slice(3));

console.log(arry7.slice(-4,-1))

//reverse using slice()

console.log(arry7.slice())


// find duplicate values in an array
let arry8 = [1,2,4,9,5,6,7,8,9,9,1,2,3]

function dupelementinarry(arry : number[]){

let dupvalarry: number[]= [];

//dupanyelement.push(arry8[0])

for (let i = 0;i<arry8.length;i++)
{
    for(let j=i+1;j<arry8.length;j++)
    {
        if(arry8[i]==arry8[j])
        {
            dupvalarry.push(arry8[i]);
                      
        }
    }
   
}
let first = dupvalarry[1]

 console.log(dupvalarry)
 console.log(first)
}

dupelementinarry(arry8)


//anagram

// let prompt = PromptSync();

// let str111 = prompt("Enter first string:")
// let str222 = prompt("Enter second string:")

// let check333 = str111.toLowerCase().split("").sort().join("")
// let check444 = str222.toLowerCase().split("").sort().join("")

// if (check333 === check444)
// { 
//     console.log("Its an anagram")
// }
// else
// {
//     console.log("Not an anagram")
// }

//console.log(check333)

//2nd smallest in an array

let arr8 = [1,4,6,7,8,3,1,8,3,2]

//element and index both

for(let element of arr8)
{
    console.log(element, arr8.indexOf(element))
}

console.log("********************************8")

for(let i = 0; i<arr8.length;i++)
{
    console.log(arr8[i],i)
}

console.log("************************************************")

arr8.forEach(function(element, index, arr8)
{
    console.log(element,index)
})

console.log("************************************************")


let square = arr8.map((a)=> a**2)
console.log(square)

console.log("************************************************")

let usd = arr8.map((inr)=>inr*91)
console.log(usd)

//filter()

let filterarr = arr8.filter(function(a){
    return a>3
})

console.log("filteredArray",filterarr)

let sale =
[
    {item: a, price: 100},
    {item: b, price: 200},
    {item: b, price: 300},
    {item: b, price: 400},
    {item: b, price: 500},
    {item: b, price: 600}
]

let aaaa = sale.filter(function(rate){
   
   if(rate.price>300)
   {
    return rate.item;
   }
})

console.log(aaaa)

let arry123 = [10,20,30,11,13,17,40,50,60]

//reduce()

let reducednum = arry123.reduce(function(sum,element){
    sum =sum+ element
    return (sum);
},0)

console.log(reducednum)

//some(fun)

let somecheck = arry123.some(function(element)
{
    return element% 2 == 0
})

console.log(somecheck)

//every(func)

let everycheck = arry123.every(function(element){
    return element%2 == 0;
})

console.log(everycheck)

//string 

let strA = "Hello WOrld"

console.log(strA.length)

console.log(strA.charAt(2))

console.log(strA.slice(2))

console.log(strA.substring(10,0))

console.log("********************************************************")

//find  2ndSmallest number

let arry112 = [1,6,3,1,0,0,7,8,5,2,1,4,5]

let arr114 = [1]

function secondsmallnum(arr: any[]) : number|null{
    let emptyarry:number[] = [];

     if(arr.length<2)
        {
            console.log("not enough elements")
            return null;
            
        }
        else{
       for(let vv of arr){
       
        if(!emptyarry.includes(vv))
        {
            emptyarry.push(vv);
        }
    
    }
   console.log(emptyarry.sort())
   return emptyarry.sort()[1] 
}
}

console.log("secondsmallestinarray:",secondsmallnum(arry112))

//find  2ndlargest number

let arry113 = [1,6,3,1,0,0,7,8,5,2,1,4,5]

console.log(arry113.sort((a , b) => b - a))



function secondarge(arr: number[]){
   
    let emptyarry : number[] = [];
    for (let ww of arr){
        
        if(!emptyarry.includes(ww))
        {
            emptyarry.push(ww);
        }
    
}
 return emptyarry.sort((a , b) => b - a)[1]
}

console.log(secondarge(arry113))

//3.	Check if an Expression is Balanced or not

let s = '{{{[[[[(((]]]}}}})))'

function isValid(s : string) {

    const stack : string[] = [];

    const map: Record<string , string> =
    {
        ')' : '(',
        '}' : '{',
        ']' : '['
    }

    for ( let char of s)
    {
        if (char =='{' || char == '(' || char == '[')
        {
            stack.push(char)
        }
        else{

            const top = stack.pop()
            if (top !== map[ char ]){
                return false;
            }
        }
    }
   return stack.length === 0;

}


console.log(isValid(s))

// character count in any string

function characterOccurance(str,letter){
   let count =0;
  for(var i=0; i<str.length-1; i++){
    if(str.charAt(i)===letter)
      {
        count++
      }
  }
  console.log(count)
  return count
}

console.log(characterOccurance("priyapri", "p"))








    
