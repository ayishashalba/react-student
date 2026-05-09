"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const zod_1 = require("zod");
const UserSchema = zod_1.z.object({
    name: zod_1.z.string(),
    age: zod_1.z.number(),
});
const result = UserSchema.safeParse({
    name: 33,
    age: 22,
});
console.log(result.success);
