let input= document.getElementById("input");
let addBtn= document.getElementById("add-btn");

let ul= document.querySelector("ul");

addBtn.addEventListener("click", function(){
  
    let list = document.createElement("li");
      list.innerText = input.value;

    let deleteBtn= document.createElement("button");
    deleteBtn.innerText= "delete";
    deleteBtn.classList.add("delete");

    list.innerText= input.value;
    list.appendChild(deleteBtn);
    ul.appendChild(list);
    input.value= "";

});

// let deleteBtns = document.querySelectorAll(".delete");
// for(let btn of deleteBtns){
//     btn.addEventListener("click", function(){
//       let par = this.parentElement;
//         par.remove();
//     });
// }
// The task that was already listed in the list item will be deleted from the list item, but the new element that is being added will not be deleted. It will be deleted through event delegation bubbling. We use this with the help of event.target. With this, it tells what event is happening on which one, and event.target tells which has been targeted. For example, if a button is clicked, node name will be button. So, we can check if the event.target.nodeName is button, then we can remove the parent element of that button. This way, we can delete the newly added element as well.

ul.addEventListener("click", function(event){
  if(event.target.nodeName == "BUTTON"){
    let par = event.target.parentElement;
    par.remove();
    console.log(event.target);
    console.log(event.target.nodeName);
    console.log("Deleted ");
  }
});