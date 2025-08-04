/* 
Week 13 Convert Week 12 to Vite and TypeScript

Author:  Karen Rogers
Start Date: 8/1/25

1.  Create a new project using Vite and TypeScript
2.  Copy the code from last week into the main.ts file
3.  Fix any TypeScript type errors
4.  Separate the code into multiple files
5.  Testing



Week 12 Final Unit Coding Project

Author:  Karen Rogers
Start date: 7/23/25

Requirements:
* Create a CRD application (CRUD without update) using json-server or another API
* Use fetch and async/await to interact with the API
* Use a form to create/post new entities
* Build a way for users to delete entities
* Include a way to get entities from the API and display them
* You do NOT need update, but you can add it if you'd like
* Use Bootstrap and/or CSS to style your project

*/

import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import "./styles.css";

type Child = {
  id: number
  childName: string
  attendance: Array<boolean>
} ;
  
const API_URL = "http://localhost:3005/children";
const todaySelect: HTMLSelectElement = document.getElementById("today-select") as HTMLSelectElement;
const daySelectionDiv: HTMLSelectElement = document.getElementById("day-selection") as HTMLSelectElement;
const classList: HTMLSelectElement = document.getElementById("class-list") as HTMLSelectElement;
const addChildClick: HTMLSelectElement = document.getElementById("add-child-button") as HTMLSelectElement;
const submitDaySelection: HTMLSelectElement = document.getElementById("submit-day-button") as HTMLSelectElement;
const childAdditionDiv: HTMLSelectElement = document.getElementById("child-addition") as HTMLSelectElement;
const newChild: HTMLSelectElement = document.getElementById("new-child") as HTMLSelectElement;


// Event listener for submit day selection button
submitDaySelection.addEventListener("click", (event) => {
  onSetDayButtonClick(event);
})

// Event listener for adding a child
addChildClick.addEventListener("click",(event) => {
  onAddChildClick(event)
});
 
 var todayString = "Monday";  // Hardwire Monday to start with


 
  todaySelect.addEventListener('change',(event) => {
    const value = (event.target as HTMLSelectElement).value;
    todayString =value;
  })
  var noDaySelectedYet = true;
 
  console.log("Running through initialization section  " +todayString + " !");
  var todayNum: number = 0;

  // Function to fetch all children from the API
  async function fetchChildren() {
    try{
      const response = await fetch(API_URL);
      const children = await response.json();
      return children;
    }catch (error) {
      console.error("Error fetching children:", error);
      return[];
    }
  }


  // Function to add a child to the API
async function addChild(childName: string) {

  console.log("name = " + childName);
    try{
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          childName: childName,
          attendance: [false, false, false, false, false]
        }),
      });
      
      const newChild = await response.json();
      return newChild;
    }catch (error) {
      console.error("Error adding child:", error);
      return null;
    }
  }



  // Function to update a child's attendance for today in the API
  async function updateTodaysAttendance(id: number, updates) {
    try{
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });
      const updatedChild = await response.json();
      return updatedChild;
    } catch(error) {
      console.error("Error updating child:", error);
      return null;
    }
  }
  
  // Function to delete a child from the API
  async function deleteChild(id: number) {
    try{
      await fetch(`${API_URL}/${id}`,{
        method: "DELETE",
      });
      return true;
    } catch (error){
      console.error("Error deleting child:",error);
      return false;
    }
  }


//////////////// Functions above this line deal with the API - Backend  ///////////////////
//////////////// Functions below this line deal with the URL - Frontend ///////////////////

  // Function to render the list of children
  async function render() {
    // Clear the current list
    classList.innerHTML = "";

    // Fetch children from API
    const children = await fetchChildren();
  
    // Loop through the children array and append each child to the classList with buttons for Edit and Delete
    children.forEach(function(child: Child) {
      const studentLi= document.createElement("li");
  
      studentLi.className =  "list-group-item d-flex justify-content-between align-items-center"

      studentLi.innerHTML = `
          <span class="child-text">${child.childName}</span>
          <div class="attendance-buttons">
            <button class="btn-sm attendMonday ${child.attendance[0] ? "btn-success" : "btn"}">Mon</button>
            <button class="btn-sm attendTuesday ${child.attendance[1] ? "btn-success" : "btn"}">Tues</button>
            <button class="btn-sm attendWednesday ${child.attendance[2] ? "btn-success" : "btn"}">Weds</button>
            <button class="btn-sm attendThursday ${child.attendance[3] ? "btn-success" : "btn"}">Thur</button>
            <button class="btn-sm attendFriday ${child.attendance[4] ? "btn-success" : "btn"}">Fri</button>
          </div>
          <div>
            <button id="attend-button" class="btn btn-sm btn-primary childAttendedToday" data-id="${child.id}">In Attendance</button>
            <button id = "delete-button"   class="btn btn-sm btn-danger deleteChild" data-id="${child.id}">Delete</button>
          </div>
        </li>`;
      
      // Set up event listener for the attend-button
      studentLi.querySelector("#attend-button")?.addEventListener("click", () => {
        toggleAttendanceFlag(child);
      })

      // Set up event listener for the delete-button
      studentLi.querySelector("#delete-button")?.addEventListener("click", async () => {
        const success = await deleteChild(child.id);
        if(success) {
          render();  // Re-render the list
        }
        

      } )
      classList.appendChild(studentLi);
    })
  }

  // Call the render function at startup
  console.log(todayString + " is from just before render")
  fillInDayOptions();
  render();

  // Add a new student
 
 
 async function onAddChildClick(event: Event) {
    event.preventDefault();   // Stops the page from refreshing and losing data
    let childNameText = newChild.value.trim();

    console.log(childNameText);

    if (childNameText !== ""){
      const newChildAdded = await addChild(childNameText);
      if(newChildAdded) {
        newChild.value="";
        render();   // New child on the list, re-render
      }
    } else {
      alert("Please enter the child's name");
    }
  }



  // Toggle attendance flag for a specific child
  async function toggleAttendanceFlag(child: Child) {
   // event.preventDefault();
   // const childId = $(this).data("id");
    
     console.log(todayString + " from beginning of toggle");
    //const attendedTodayButton = $(this).closest("li").find(`.attend${todayString}`);
    //const attendedToday = attendedTodayButton.hasClass("btn-success");
    
    //const response = await fetch(`${API_URL}/${childId}`);
    //const child = await response.json();
    const attendanceArray=child.attendance;
    todayNum = getTodayNum(todayString);
    attendanceArray[todayNum] = attendanceArray[todayNum] ? false: true;  // This is where the toggling happens!
    const success = await updateTodaysAttendance(child.id, {attendance: attendanceArray}); // Wait for API to update

     console.log(todayString + " from end of toggle" + noDaySelectedYet);
    if(success) {
      render();
    }
       console.log(todayString + " from very end of toggle"+ noDaySelectedYet);

      return;
  };


  /* // Delete a child
  $(document).on("click", ".deleteChild", async function() {
    const childId = $(this).data("id");
    const success = await deleteChild(childId);
    if(success) {
      render();  // Re-render the list
    }
  }); */

  // Update the today variable
  // Convert today name to number
  function getTodayNum(todayString: string) {


    switch(todayString) {
      case "Monday":
        todayNum = 0;
        break;
       case "Tuesday":
        todayNum = 1;
        break;
     case "Wednesday":
        todayNum = 2;
        break;
     case "Thursday":
        todayNum = 3;
        break;
     case "Friday":
        todayNum = 4;
        break;
    }
    return todayNum ;
  }

    // Set day to take attendance
   
 
  function onSetDayButtonClick(event: Event) {
  //$("#formSelectDay").on("click", async function(event: Event) {
    event.preventDefault();   // Stops the page from refreshing and losing data
    //noDaySelectedYet=false;   // Set flag to prevent todayString from being reset to Monday
     console.log("I got to here!!!");
    //todayString = $(`#today-select`).val();
   // todayString = today.value;
    console.log(todayString);
    fillInDayOptions();
  }
 
  function fillInDayOptions() {
    todaySelect.innerHTML = "";  // Clear the options for days to be selected then refill them
    const optionsDiv = document.createElement("div");
    optionsDiv.innerHTML = `
      <option id="day-0" value="Monday" ${todayString==="Monday" ? "selected " : "" }  >Monday</option>
      <option id="day-1" value="Tuesday" ${todayString==="Tuesday" ? "selected " : "" } >Tuesday</option>
      <option id="day-2" value="Wednesday" ${todayString==="Wednesday" ? "selected " : "" } >Wednesday</option>
      <option id="day-3" value="Thursday" ${todayString==="Thursday" ? "selected " : "" } >Thursday</option>
      <option id="day-4" value="Friday" ${todayString==="Friday" ? "selected " : "" } >Friday</option>  `;
    todaySelect.appendChild(optionsDiv);
  } 

//}) // End of document.ready function