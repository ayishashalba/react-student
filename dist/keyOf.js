"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getValue(obj, key) {
    return obj[key];
}
const user = { id: 1, name: "Asha" };
console.log(getValue(user, "id"));
