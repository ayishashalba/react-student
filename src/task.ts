export{};
interface Students{
    name:string;
    mark:number;
}
const students:Students[]=[
    {name:"Anu",mark:75},
    {name:"Manu",mark:35},
    {name:"Ameena",mark:99},
    {name:"Asha",mark:44},
    {name:"Ammu",mark:54},
    {name:"John",mark:45}
];
function checkResult(students:Students):string{
    return students.mark>45?"Pass":"Fail";
}

let total=0;

console.log("Student Results:\n");

students.forEach((student) => {
  const result = checkResult(student);

  console.log(`${student.name}: ${result}`);

  total += student.mark;

});

const average=total/students.length;

console.log("\nSummary Report");
console.log(`Total Students: ${students.length}`);
console.log(`Average Mark: ${average.toFixed(2)}`);