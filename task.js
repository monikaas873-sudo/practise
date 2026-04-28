let value=["no","sentence","ends","with","because","because","is", "a","conjuction "]
//create a function called unique that takes this array as input and return only the unique elements

function unique(arr)
{
    let myval=new Set(arr)
    myval.forEach((val)=>{console.log(val)})
}
unique(value)

//task 2
/*
given a list of arrays with anagrams,filter only the words that are not anagrams

let ana=[nap,pan,ear,ARE,ERA,teacher,cheater,hectare]
output:
[nap,ear,teacher]
*/

function clean(arr)
{
    let map=new Map()
    for(let words of arr)
    {
        let sort=words.toLowerCase().split('').sort().join('')
        map.set(sort,words)
    }
    return Array.from(map.values())

}
let ana=['nap','pan','ear','ARE','ERA','teacher','cheater','hectare']
console.log(clean(ana))
