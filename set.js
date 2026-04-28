/*
Does not contain duplicate
one null values is allowed
it is not index based

to create a set : new set[iterable]
to add values : set.add(value)
to delete value:set.delete(value)
to check whether the set has a specific value: se.hass(value)
to clear the set: set.clear()
to check the size : set.size()
*/

let set=new Set()
// set.add(23)
// set.add(null)
// set.add(false)
// console.log(set)

let moni={name:"monika"}
let chay={name:"chaaya"}
let manu={name:"manasa"}
let bha={name:"bhavya"}
set.add(moni);
set.add(chay)
set.add(manu)
set.add(bha)
for(let names of set)
{
    console.log(names)
}

