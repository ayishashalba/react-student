"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// let name: string = "gandhi";
// let age: number = 20;
// let isStudent: boolean = true;
// console.log(name, age, isStudent);
// let city: string = "Calicut";
// let temperature: number = 32;
// console.log(`City: ${city}, Temp: ${temperature}`);
class Animal {
    speak() {
        console.log("Animal sound");
    }
}
class Dog extends Animal {
    speak() {
        console.log("Dog barks");
    }
}
new Dog().speak();
