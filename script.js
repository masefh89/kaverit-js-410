/* we create some variables for the elements, these elements have id
within our html codes and we want write some js codee
that the user inteact withthe page */
const nameInput = document.getElementById("nameinput");
const okBtn = document.getElementById("okbtn");
const List = document.getElementById("namelist");

//assigning an empty arry to the name lis 
// we get all 10 names from the user and then dislpaly it in html page
let nameList = [];

/* definning a function that add names
to our list */
function addName(){
    /* getting rid of the spaces that user might add
    before and after entering the name in the input
    we use trim() */
    let name = nameInput.value.trim();

    //if string is not empty and the langth of the list is less than 10
    if (name && nameList.length < 10){

        //add the name to the end of the list if there is names already
        nameList.push(name);

        /* after adding name we set the nameInput.value to 
        an empty string for another name to be added */ 
        nameInput.value = "";

        /* putting the cursor inside the nameinput form */
        nameInput.focus();

        /* if there are ten names in the name list
        then call the update() function
        create a variable for closing the poped up window and close the 
        poped up window with hide() methode and at laset
        make the list empty */
        if (nameList.length === 10){
            updateList();
            let modal = bootstrap.Modal.getInstance("start");
            modal.hide();
            nameList = [];
        }

    }
};
/*the function below  
first clears the html and then 
for each name in nameslist, it creates a 
new list item
then assign the name to the <li> name </li>
and then adds it the list on the 
webpage*/
function updateList(){
    List.innerHTML = "";
    nameList.forEach((name) => {
        let li = document.createElement("li");
        li.textContent = name;
        List.appendChild(li);
    });
};

/* 
we let the user to add names to the list
by pressing Enter,
*/
nameInput.addEventListener("keydown", function(event){
    if (event.key === "Enter"){
        event.preventDefault();
        addName();
    };

});
/* 
here we let the user to display the names on the page by
clicking the OK button, if there is at least one name
in the list
after the display then it will
close the poped up window
and it does empty the lsit
 */
okBtn.addEventListener("click", function(){
    if (nameList.length > 0){
        updateList();
        let modal = bootstrap.Modal.getInstance("start");
        modal.hide();
        if(nameList.length === 10){
            nameList = [];
        }
    }

});