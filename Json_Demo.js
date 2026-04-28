let data={
    createAt:new Date()
}
console.log(JSON.stringify(data))

let classroom={
    room_number:2,
    toJSON(){   //explicitly conver to json file
        return `Room - ${this.room_number} is where javascript dicussion is happening`
    }
}

console.log(JSON.stringify(classroom))