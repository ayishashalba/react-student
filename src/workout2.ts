// //union type
// type union="start"|"end";
// let u:union="start";
// console.log(u);

// //type narrowing
// function print(value:string|number){
//     if(typeof value==="string"){
//         console.log(value.toUpperCase());
//     }
//     else{
//         console.log(value.toFixed(3));
//     }
// }
// print(23);
// print("asha");

// //enum
// enum Role{
//     admin="Admin",
//     user="User"
// }
// console.log(Role.user);

// //keyof
// export{}
// type user={
//     id:number;
//     name:string;
// }
// type keys=keyof user;
// const key:keys="id";
// console.log(key);

// //string interpolation
// let name="ashas";
// console.log(`my name is ${name}`);

// //conditional type
// type isString<T>=T extends string?"yes":"no";
// type A=isString<string>
// type B=isString<number>
// let a:A="yes";
// let b:B="no";
// console.log(a,b);

// //method override
// class Animal{
//     speak(){
//         console.log("Animal sound");
//     }
// }
// class Dog extends Animal{
//     override speak(){
//         console.log("bou bou");
//     }
// }
// const dog = new Dog();
// dog.speak();

// //void
// function greets():void{
//     console.log("hello");
// }
// greets();

// //never
// function throwError(): never {
//   throw new Error("Something went wrong");
// }

// // default parameter
// function greet(name:string="anu"){
//     console.log(name);
// }
// greet("asha");

// // rest parameter
// function sum(...nums:number[]){
//     const total=nums.reduce((a,b)=>a+b);
//     console.log(total);
// }
// sum(1,9);

// //typeof
// function number(a:any):any{
//    if (typeof a ==="number"){
//     return a*a
//    }else {
//     return 10
//    }
// }
// console.log(number(5))

//optional chaining
// export{}
// const user = {
//   profile: {
//     name:"str",
//   },
// };
// console.log(user.profile?.name);

// //generics
// function greet<T>(data : T): T {
//     return data;
// }
// console.log(greet<number>(20));

// // interface
// interface User {
//     name : string;
//     age : number;
// }
// const person : User = {
//     name : "gayathri",
//     age : 22
// };
// console.log(person);

