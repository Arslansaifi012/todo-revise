
const addinput = document.getElementById("input-box") ;
const addButton = document.getElementsByClassName("add-button")
const listContainer = document.getElementsByClassName("list-container") ;
// const todoItem =  document.getElementsByClassName("todo-item") ;









addButton[0].addEventListener('click', (e)=>{
    const value = addinput.value ;

    addProductinLIst(value) ;
}); 


let todoArr = ["like this video"] ;

const addProductinLIst = (value) =>{
   
    let word = value ;
    todoArr.push(word)

listContainer[0].innerHTML = "" ;

todoArr.forEach((items)=>{
    const todoItems = `
 <div class="todo-item">

        <div class="left-side">
            <input type="checkbox">
            <span>${items}</span>
        </div>

        <div class="right-side">
            <button>❌</button>
            <button>🔄</button>
        </div>

    </div>
    ` ;
    listContainer[0].innerHTML += todoItems 
    
});
addinput.value = ""
} ;


