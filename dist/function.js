"use strict";
// function greet(name: string): void {
//   console.log("Hello " + name);
// }
// greet("Ashass");
// export{};
// function add(a:number,b:number):number{
//     return a+b;
// }
// console.log(add(3,4));
// type ApiResponse<T> =
//   | { ok: true; data: T }
//   | { ok: false; error: string };
// async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
//   try {
//     const res = await fetch(url);
//     const data = await res.json();
//     return { ok: true, data };
//   } catch (e) {
//     return { ok: false, error: "Error" };
//   }
// }
// // 👇 Add this
// async function main() {
//   const result = await fetchData<any>("https://jsonplaceholder.typicode.com/users");
//   if (result.ok) {
//     console.log(result.data);
//   } else {
//     console.log(result.error);
//   }
// }
// main();
