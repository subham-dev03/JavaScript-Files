let obj={
    name:"Subham Ghosh",
    Roll:"45",
    Sub:"Computer Science"
}
for (const key in obj){
    // console.log(key)
    const element=obj[key]
    console.log(key,element)
}   

for(const c of "Subham"){
    console.log(c)
}

i=0
while(i<5){
    console.log(i)
    i++
}

console.log("Do and While Loop")

i=11
do{
    console.log(i)
    i++
}
while(i<10)
