async function getData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data: unknown = await response.json();
  console.log(data);
}
getData();