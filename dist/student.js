"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const students = [
    { name: "shalba", mark: 67 },
    { name: "Gayathri", mark: 75 },
    { name: "sinto", mark: 39 }
];
students.forEach((s) => {
    if (s.mark >= 40) {
        console.log(`${s.name}: Pass`);
    }
    else {
        console.log(`${s.name}: Fail`);
    }
});
