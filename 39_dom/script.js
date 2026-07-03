document.getElementById('title')
/* <h1 id=​"title" class=​"headiing">​DOM learning on chai aur code​</h1>​ */

document.getElementById('title').id
'title'

document.getElementById('title').class
// undefined

document.getElementById('title').className
// 'headiing'


document.getElementById("title").getAttribute('id')
// 'title'

document.getElementById("title").getAttribute('class')
// 'headiing'

//setAttribute
document.getElementById("title").setAttribute('class', 'test heading')

//style
document.getElementById('title').style.color = 'red' //or
const title = document.getElementById('title')
title.style.color = 'red'

title.style.texContent = 'Dom learning on chai aur code'
title.style.innerHtml = 'Dom learning on chai aur code'
title.style.innerText = 'Dom learning on chai aur code'
title.style.innerContent = 'Dom learning on chai aur code'


//queryaSelector
const myUl = document.querySelcector('ul');
const turnGreen = myUl.querySelcector(li)
turnGreen.style.backgroundColor = 'green'
turnGreen.style.padding = "10px"
turnGreen.style.innertext = 'five'

document.querySelcector('#title');
document.querySelcector('.headiing');

const tempLiList = document.querySelectorAll('li')
console.log(tempLiList);
tempLiList[0].style.color = 'red'

tempLiList.forEach(function (li) {
  li.style.backgroundColor = 'yellow'
})


//getElemntByClassName
const tempClassList = document.getElementsByClassName('list-item')

tempClassList.forEach(function (li) {
  console.log(li);
})
//convert into array
Array.from(tempClassList)
const myConvertedArray = Array.from(tempClassList)
myConvertedArray.forEach(function(li){
  li.style.color = 'orange'
})