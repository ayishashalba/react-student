import { z } from "zod";
const UserSchema = z.object({
  name: z.string(),
  age: z.number(),
});
const result = UserSchema.safeParse({
  name: 33,
  age: 22,
});
console.log(result.success);