function sum(a,b,c){
    d=a+b+c
    return d
}
addition=sum(1,2,3)
console.log("The addition is: ",addition)
addition=sum(3,3,3)
console.log("The addition is: ",addition)


function test(name){
    console.log("Hey "+name+" You are really Good")
    console.log("Hey "+name+" You are passed for this round")
    console.log("Hey "+name+" You are qualify for next round")
}

test("Subham")
test("Sandipa")


//Arrow Function

const Div=(x,y)=>{
    console.log(x/y);
    // return (x/y);
}

Div(10,2)
