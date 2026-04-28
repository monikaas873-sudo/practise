/*
To create a new Map=new Map()
To add values - map.set(key,value)
To retrieve the value based on a key =map.get(key)
To checck whether the map has a specific key=map.has(key)
To remove an element based on a key=map.delete(key)
To delete the entire content of a map=map.clear()
To find the size of the map=map.size()

*/

let map=new Map()
map.set(12,"monika")
map.set(false,"boolean values")
map.set("mandya","district")
map.set(false,"boolean")
console.log(map.get(12))
console.log(map.get(false))


let person={
    name:"moni"
}
map.set(person,123)
console.log(map.get(person.name))

let color=new Map([
    ['r','red'],
    ['g','green'],
    ['b','blue']
])
for(let col of color)
{
    console.log(col)
}

//iterating only for the keys
for(let colo of color.keys())
{
    console.log(colo)
}

//iterating only for the values
for(let val of color.values())
{
    console.log(val)
}