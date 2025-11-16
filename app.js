function additem() {
    
const values =  document.getElementById("textbox").value
 

document.getElementById("items").innerHTML += ` <div class="li" >  <h1 id="vv"> ${values} </h1> <button id="del" onclick="deleted()" >Done</button> </div>
  `

}



function deleted() {
    document.getElementById("del").parentElement.remove()
}

