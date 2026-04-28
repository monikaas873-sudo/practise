class Laptop{
    //variables
    //A variable cannot be declared using let or var or const
    //in the class create variables are considered only instance variables
    age=21

    //constructor
    constructor()
    {

    }

    //methods
    displatData()
    {
        console.log(this.age)
    }
}
let lap=new Laptop()
console.log(lap.age)
lap.displatData()
console.log(Laptop.age)  //static variables are not allowed in class only instance variables