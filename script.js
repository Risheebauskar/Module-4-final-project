const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");

const addBtn = document.getElementById("addBtn");
const message = document.getElementById("message");
const employeesDiv = document.getElementById("employees");

let employees = [];
let id = 1;


addBtn.addEventListener("click", () => {

    let name = nameInput.value.trim();
    let profession = professionInput.value.trim();
    let age = ageInput.value.trim();

    if(name === "" || profession === "" || age === ""){
        message.innerText =
            "Error : Please Make sure all the fields are filled before adding in an employee!";
        message.className = "error";
        return;
    }

  
    let employee = {
        id: id++,
        name: name,
        profession: profession,
        age: age
    };

    employees.push(employee);

    message.innerText = "Success : Employee Added!";
    message.className = "success";

    nameInput.value = "";
    professionInput.value = "";
    ageInput.value = "";

    displayEmployees();
});



function displayEmployees(){

    if(employees.length === 0){
        employeesDiv.innerHTML =
            `<p class="empty">You have 0 Employees.</p>`;
        return;
    }

    employeesDiv.innerHTML = "";

    employees.map((emp,index)=>{

        employeesDiv.innerHTML += `
        <div class="employee">
            <div class="details">
                <span>${index+1}.</span>
                <span>Name : ${emp.name}</span>
                <span>Profession : ${emp.profession}</span>
                <span>Age : ${emp.age}</span>
            </div>

            <button class="deleteBtn"
            onclick="deleteEmployee(${emp.id})">
            Delete User
            </button>
        </div>
        `;
    });

}

function deleteEmployee(id){

    employees = employees.filter(emp => emp.id !== id);

    displayEmployees();
}