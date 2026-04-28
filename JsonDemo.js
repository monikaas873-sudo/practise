let user={
    name:"monika",
    age:21,
    isAdmin:false,
    salary:undefined,
    greet:function(){
        console.log("Hello")
    }
}
let json=JSON.stringify(user)
console.log(json)
console.log(typeof(json))


/*
while using JSON.stringify()

*/