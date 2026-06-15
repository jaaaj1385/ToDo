const addBtn = document.querySelector(".input-todo button");
const inputBox = document.getElementById("texts");
const todoList = document.querySelector(".todo-list");
const deleteAllBtn = document.querySelector(".info-box button");
const namebox = document.getElementById("name");
const number = document.getElementById("num");

number.onkeyup = () => {
    let userEnteredValue = number.value;

    if(userEnteredValue.trim() != 0){
        addBtn.classList.add("active")
    }else {
        addBtn.classList.remove("active")
    }
}

namebox.onkeyup = () => {
    let userEnteredValue = namebox.value;

    if(userEnteredValue.trim() != 0){
        addBtn.classList.add("active")
    }else {
        addBtn.classList.remove("active")
    }
}

inputBox.onkeyup = () => {
    let userEnteredValue = inputBox.value;

    if(userEnteredValue.trim() != 0){
        addBtn.classList.add("active")
    }else {
        addBtn.classList.remove("active")
    }
}

addBtn.addEventListener('click' , function(){
    let userEnteredValue = number.value + "- " + namebox.value + ": " + inputBox.value;

    const getLocalStorageData = JSON.parse(localStorage.getItem('todo')) || [];
    getLocalStorageData.push(userEnteredValue)

    localStorage.setItem('todo' , JSON.stringify(getLocalStorageData))

    showTasks()
    addBtn.classList.remove("active")
    inputBox.value = '';
    namebox.value = '';
    number.value = '';
    namebox.focus();
})

showTasks()

function showTasks(){
    let getLocalStorageData = localStorage.getItem('todo')

    if(getLocalStorageData == null){
        listArray = [];
    }else {
        listArray = JSON.parse(getLocalStorageData)
    }

    const pendingTasksNumb = document.querySelector(".pendingTasks")
    pendingTasksNumb.textContent = listArray.length;

    if(listArray.length > 0){
        deleteAllBtn.classList.add("active")
    }else {
        deleteAllBtn.classList.remove("active")
    }

    let newTag = "";
    listArray.forEach((element,index) => {
        newTag += `
        <li class="box">
            ${element}
            <div class="btn">
                <button id="delete" onclick="deleteTask(${index})">حذف</button>
                <button id="edit" onclick="ToggleMenu()">ویرایش</button>
            </div>
        </li>
        `
    })

    todoList.innerHTML = newTag;
    inputBox.value=""
}

function ToggleMenu () {
    const togglemenu = document.querySelector('.menu');
    togglemenu.classList.toggle('active')
}

function deleteTask(index){
    const getLocalStorageData = JSON.parse(localStorage.getItem('todo')) || [];
    const updatedTasks = getLocalStorageData.filter((_,i) => i !== index)
    localStorage.setItem('todo' , JSON.stringify(updatedTasks))
    showTasks()
}

deleteAllBtn.addEventListener('click' , function(){
    localStorage.removeItem('todo');
    showTasks()
})

const editedname = document.getElementById("name2");
const editedinput = document.getElementById("texts2");
const editedBtn = document.querySelector(".menu button");

editedname.onkeyup = () => {
    let userEnteredValue = editedname.value;

    if(userEnteredValue.trim() != 0){
        editedBtn.classList.add("active")
    }else {
        editedBtn.classList.remove("active")
    }
}

editedinput.onkeyup = () => {
    let userEnteredValue = editedinput.value;

    if(userEnteredValue.trim() != 0){
        editedBtn.classList.add("active")
    }else {
        editedBtn.classList.remove("active")
    }
}

editedBtn.addEventListener('click' , function(){
    localStorage.removeItem('todo');
    namebox.value = editedname.value;
    inputBox.value = editedinput.value;
    let userEnteredValue = number.value + "- " + namebox.value + ": " + inputBox.value;

    const getLocalStorageData = JSON.parse(localStorage.getItem('todo')) || [];
    getLocalStorageData.push(userEnteredValue)

    localStorage.setItem('todo' , JSON.stringify(getLocalStorageData))

    showTasks()
})
