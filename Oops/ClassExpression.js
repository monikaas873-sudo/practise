let emp=function test(){console.log("Hii")}  //Function Expression
emp()

//class expression
let prod=class{
    name="monika";
    display(){console.log(this.name)}
}
let t=new prod()
t.display()