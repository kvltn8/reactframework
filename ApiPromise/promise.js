/*
Promise is  a way js 
->to do non blocking code
 3.Functions
 1.console.log hello world

*/
function hello(){
  console.log("Hello World")
}

 /*async function countToN(){
  return  new Promise((resolve, reject) => {
  for(let i = 0; i < 3; i++){}
    console.log("complete counting")
 });
};*/
function countToN(){
  return new Promise((resolve, reject) =>{
    setTimeout (() => {
for (let i = 0; i < 300000; i++ ){}
console.log("Complete counting");
resolve("done");
  },0);
  })
}

 function bye(){
  console.log("Bye now")
 };

 async function main(){
   let y = countToN();
   console.log(y)
   hello();
 bye();

 }
 
 /*let y = countToN();
 console.log(y)
 hello();
 bye();*/

 function thief1(){
return "1111111111"
 }
 function thief2(){
  return new promise(() =>(
setTimeout(()=> {
  console.log("Looking for m id")
})
  ));
 }
 function thief3(){
  
 }