class Vehicle{
    constructor(name)
    {
        this.name=name
    }
    startVehicle()
    {
        console.log(`vehicle sattrted`)
    }
}
class Car extends Vehicle{
    constructor(name)
    {
        console.log("Hello")
    }
    startVehicle()
    {
        console.log("Car is started")
    }
}
c=new Car()
c.startVehicle();