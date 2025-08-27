const nameInput = document.getElementById("nameinput");
const add = document.getElementById("add");
const erase = document.getElementById("erase");
const organize = document.getElementById("organize");
const nameList = document.getElementById("namelist");

let names = []
function addName(){
    let name = nameInput.value.trim();
    if (name){
        let li = document.createElement("li");
        li.textContent = name;
        nameList.appendChild(li);
        nameInput.value = "";
        nameInput.focus();
        names.push(name)


    }
};

add.addEventListener("click" , function(){
    addName();
});

function removeName(){
    const nameList = document.getElementById("namelist");
    const nameInput = document.getElementById("nameinput");
    let name = nameInput.value.trim();
    let list = Array.from(nameList.children);
    list.forEach(item => {
        if(item.textContent === name){
            nameList.removeChild(item);
            nameInput.value = "";
            nameInput.focus();
        }
    })
};

erase.addEventListener("click" , function(){
    removeName();
});

function edit(){
    const nameList = document.getElementById("namelist");
    let list = Array.from(nameList.children);
    list.sort((a,b) => a.textContent.localeCompare(b.textContent));
    nameList.innerHTML = "";
    list.forEach(item => nameList.appendChild(item));

};

organize.addEventListener("click" ,edit);


nameInput.addEventListener("keydown", function(event){
    if (event.key === "Enter"){
        event.preventDefault;
        addName();
        nameInput.value = "";
        nameInput.focus();
        }
    }
);
