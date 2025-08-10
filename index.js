import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js"
import { getDatabase ,
    ref,
    push,
    onValue,
    remove
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js"


const firebaseConfig = {
    databaseURL : "https://leads-tracker-app-1f100-default-rtdb.firebaseio.com/"
}

const app = initializeApp(firebaseConfig);
const database = getDatabase(app)
const referenceInDB = ref(database, "leads")

onValue(referenceInDB, function(snapshot){
    const snapshotDoesExist = snapshot.exists()
    if(snapshotDoesExist){
        console.log(snapshot.val())
    const snapshotValues = snapshot.val()
    const leads = Object.values(snapshotValues)
    render(leads)
    }
})

console.log(database)


//myLeads=JSON.stringify(myLeads)

//console.log(typeof myLeads)

//another way to declare variables
//can't be reassgined
const inputEl=document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
let inputBtn=document.getElementById("input-btn")
const delBtn=document.getElementById("delete-btn")
const themeToggle = document.getElementById("checkbox"); // Theme toggle checkbox

//console.log(localStorage.getItem("Netflix"))

// HINTS:
// localStorage.setItem(key, value)
// localStorage.getItem(key)
// localStorage.clear()
// PS: both key and value need to be strings

// Falsey Values :  false, 0, "", null, undefined, NaN
// null -> how you as a developer signalize emptiness
// undefined -> how JavaScript signalizes emptiness




function render(leads){
    let listItems =""
    // Render the leads in the unordered list using ulEl.textContent
    for (let i = 0; i < leads.length; i++) {
        //rendering html elements with js
        //listItems += "<li><a href='" + myLeads[i] + "' target='_blank'>" + myLeads[i] + "</a></li>"
        //Template String Method    
        listItems += `
            <li>
                <a target="_blank" href="${leads[i]}">
                    ${leads[i]}
                </a>
            </li>
        `
        console.log("listItems:"+listItems)
        //New method alternate innerHTML
        /*const li = document.createElement('li')
        li.textContent = myLeads[i]
        ulEl.append(li)*/ 
    }
    ulEl.innerHTML=listItems
}


//Save button function
inputBtn.addEventListener("click", function() {
    push(referenceInDB, inputEl.value)
    inputEl.value=""

})

//Delete button function
delBtn.addEventListener("dblclick", function(){
    remove(referenceInDB)
    ulEl.innerHTML = ""

})


// Retrieve theme preference from local storage
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.body.classList.add(currentTheme);
    // Set the checkbox state based on the theme
    if (currentTheme === 'dark-theme') {
        themeToggle.checked = true;
    }
}

// Event listener for the theme toggle switch
themeToggle.addEventListener("change", function() {
    if (themeToggle.checked) {
        document.body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light-theme'); // Or remove 'theme' item for default
    }
});


