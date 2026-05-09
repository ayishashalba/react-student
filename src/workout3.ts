type user={
id:number,
firstName:string
};
type ApiResponse={
    users:user[];
};
async function getUser():Promise<void>{
    const res=await fetch("https://dummyjson.com/users?limit=3");
    const data:ApiResponse=await res.json();
    console.log(data);
}
getUser();