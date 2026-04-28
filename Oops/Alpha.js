class Alpha{
    static age;
    static display()
    {
        console.log(Alpha.age)
    }
}
Alpha.age=34
Alpha.display()
//All the static memebers can be access using class name in javascript otherwise give a reference error  possible in java