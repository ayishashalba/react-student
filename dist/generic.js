"use strict";
// function identity<T>(value:T):T{
//   return value;
// }
// console.log(identity<string>("hello"));
// interface ApiResponse<T>{
//   data:T;
// }
// const res:ApiResponse<string>={
//   data:"nice"
// };
// console.log(res.data);
// function getId<T extends{id:number}>(item:T):number{
//   return item.id;
// }
// export{}
// const user={id:2,name:"shalu"};
// // user.forEach(user=>{
//   console.log(getId(user));
// // });
// class Box<T>{
//   value:T;
//   constructor (value:T){
//     this.value=value;
//   }
// }
// export{}
// const user=new Box<string>("meet");
// console.log(user.value);
// interface ApiResponse<T>{
//   data:T;
// }
// const res:ApiResponse<string>={
// data:"you",
// };
// console.log(res.data);
// export{}
// const name="Ayisha shalba";
// const age="23";
// console.log(`my name is ${name} and i am ${age} years old.`);
// class User{
//   readonly id: number;
//   constructor (id:number){
//     this.id=id;
//   }
// }
// const u=new User(1);
// u.id=2;
