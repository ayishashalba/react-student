export{}
type User = {
  id: number;
  name: string;
};

function getValue<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const user = { id: 1, name: "Asha" };

console.log(getValue(user, "id"));