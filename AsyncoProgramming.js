function fetchData()
{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Data fetched from the server")
        }, 3000)
    })
}

async function display() {
    console.log("Feteching data...")
    let data=await fetchData();
    console.log(data

    )
    
}
display()