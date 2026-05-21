/* Create a business name generator by combining list of adjectives and shop name and another word
without using arrey

Adjectives:
Crazy 
Amazing
Fire 

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub


*/

let value=Math.random()*100
let C="Crazy"
let A= "Amazing"
let F= "Fire"

let E="Engine"
let Fo= "Foods"
let G="Garments"

let B="Bros"
let L= "Limited"
let H="Hub"

console.log(value) 

if(value<=33.333333333333336){
    alert(`Company name is ${C} ${E} ${B}`)
}
else if ((33.333333333333336< value) && (value <= 66.66666666666667)){
    alert(`Company name is ${A} ${Fo} ${L}`)
}
else if((66.66666666666667< value) && (value<=99.99999999999997)){
    alert(`Company name is ${F} ${G} ${H}`)
}