class Company{
    static name="Recursive Coders Bengaluru"
    gst_no
    address
    constructor(gst_no,address)
    {
        this.gst_no=gst_no
        this.address=address
    }
    display(){
        console.log(`Name of the company:${Company.name}`)
        console.log(`Comany GST Number :${this.gst_no}`)
        console.log(`Company Addres:${this.address.city},${this.address.state}`)
    }
}

class Address{
    state
    city
    constructor(state,city)
    {
        this.state=state
        this.city=city
    }

}

let addr=new Address("karnataka","Bengaluru")
let h=new Company("84797947Tk32",addr)
h.display()