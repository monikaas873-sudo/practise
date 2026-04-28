function fetchData(userId)
{
    return  new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(userId==1001)
            {
                resolve(`User ${userId} fetched successfully`)
            }
            else{
                reject(`User ${userId} not found`)
            }
        })
    })
}