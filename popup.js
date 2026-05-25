//chrome://extensions/
/*let myleads=[]//"www.awesomelead.com","www.epiclead.com","www.greatlead.com"]
const inputEl=document.getElementById("input-el")
const inputBtn=document.getElementById("input-btn");

const ulEl=document.getElementById("ul-el")
//console.log(ulEl)

// SAVE INPUT
inputBtn.addEventListener("click",function()
{
    myleads.push(inputEl.value)
    inputEl.value=""
    //console.log(myleads)
    renderLeads()
})

// 1. Create a variable, listItems, to hold all the HTML for the list items
// Assign it to an empty string to begin with


// SHOW LEADS
function renderLeads()
{
    let listItems=""
    for(let i=0;i<myleads.length;i++)
    {
       // 2. Add the item to the listItems variable instead of the ulEl.innerHTML
    //listItems +="<li><a target='_blank' href='" +myleads[i]+"'>"+myleads[i]+"</a></li>"
    listItems +=
    <li>
        <a target='_blank' href="${myleads[i]}">
        ${myleads[i]}
        </a>
        </li>
    
    /*const li=document.createElement("li")
    li.textContent=myleasds[i]
    ulEl.append(li)

    }
// 3. Render the listItems inside the unordered list using ulEl.innerHTML
ulEl.innerHTML=listItems
}*/











/* template strings/literals

const recipient = "James"
// Create a new variable, sender, and set its value to your name
const sender = "Per Harald Borgen"
// Use your sender variable instead of "Per"
const email = `Hey ${recipient}! How is it going? Cheers ${sender}`

console.log(email)*/

/*const recipient = "James"
// Create a new variable, sender, and set its value to your name
const sender = "Per Harald Borgen"
const email=`Hey ${recipient}!
 How is it going? 
 Cheers ${sender}`
 console.log(email)*/

 let myLeads = []

let inputEl = document.getElementById("input-el")
let inputBtn = document.getElementById("input-btn")
let ulEl = document.getElementById("ul-el")
let deleteBtn = document.getElementById("delete-btn")
let tabBtn = document.getElementById("tab-btn")

// Local storage se data lana
let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if(leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    renderLeads()
}

// SAVE INPUT
inputBtn.addEventListener("click", function(){

    myLeads.push(inputEl.value)

    inputEl.value = ""

    localStorage.setItem("myLeads", JSON.stringify(myLeads))

    renderLeads()
})

// SAVE TAB
tabBtn.addEventListener("click", function(){

    chrome.tabs.query(
        {active: true, currentWindow: true},

        function(tabs){

            myLeads.push(tabs[0].url)

            localStorage.setItem(
                "myLeads",
                JSON.stringify(myLeads)
            )

            renderLeads()
        }
    )
})

// DELETE ALL
deleteBtn.addEventListener("dblclick", function(){

    localStorage.clear()

    myLeads = []

    renderLeads()
})

// SHOW LEADS
function renderLeads(){

    let listItems = ""

    for(let i = 0; i < myLeads.length; i++){

        listItems += `
            <li>
                <a target='_blank' href='${myLeads[i]}'>
                    ${myLeads[i]}
                </a>
            </li>
        `
    }

    ulEl.innerHTML = listItems
}