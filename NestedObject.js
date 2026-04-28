let order={
    order:101,
    customer:{
        name:"Modi",
        city:"Washington DC"
    },
    product:["Laptop","Projector"]
}

let json_str=JSON.stringify(order)
console.log(json_str)

let json_bool=JSON.stringify(order)
console.log(json_str)


//Nested objects and arrays are automatically handled by Stringify.

let classroom={room_no:3}
let meetings={title:"standup meeting"}
classroom.meetings=meetings
meetings.classroom=classroom

console.log(classroom.meetings)
console.log(meetings.classroom)

