const inputBox=document.getElementById("input-box");
const listConatiner=document.getElementById("list-container");

function addTasktolist(){
    if(inputBox.value === '')
    {
        alert('you must write text to add to list');
    }
    else{
        let li=document.createElement('li');
        li.innerHTML=inputBox.value;
        listConatiner.appendChild(li);
        let crossIcon=document.createElement('span');
        crossIcon.innerHTML="\u00d7";
        li.appendChild(crossIcon);
    }
    inputBox.value="";
    saveData();
}
listConatiner.addEventListener('click',function(e){
    //first find where it has been clicked
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        saveData();
    }
},false);

//fn which save current content of listcontainer into local storage of browser as name data when called
function saveData(){
    localStorage.setItem("data",listConatiner.innerHTML);
}
function showData(){
    listConatiner.innerHTML=localStorage.getItem("data");
}
showData();