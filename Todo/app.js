let inpBox = document.getElementById("inpBox")
let addBtn = document.querySelector(".addBtn")
let secondBox = document.querySelector(".secondBox")



addBtn.addEventListener("click", postData)


let API = "https://69a4ba4d885dcb6bd6a680d4.mockapi.io/api/v1/tasks"


async function fetchData() {
    let response = await fetch(API)
    let data = await response.json()
    if (data) {

        secondBox.innerHTML = ""
        data.forEach((obj) => {
            let div = document.createElement("div")
            div.className = "todo"
            div.innerHTML =
                `<p class="task">${obj.text}</p>
                <input class="editInput">
                    <div class="btnContainer">
                        
                        <button class="delBtn">Delete</button>
                        <button class="editBtn">Edit</button>
                        <button class="saveBtn">Save</button>
                        
                    </div>`

            let inp = div.querySelector(".editInput")
            let task = div.querySelector(".task")
            let saveBtn = div.querySelector(".saveBtn")
            let editBtn = div.querySelector(".editBtn")
             
            let deleteBtn = div.querySelector(".delBtn")
            deleteBtn.addEventListener("click", function () {
                deleteBtn.innerText = "Deleting..."
                deleteBtn.disabled = true
                deleteData(obj.id)
            })

            editBtn.addEventListener("click", function () {
                task.style.display = "none"
                inp.style.display = "inline-block"
                inp.value = `${obj.text}`


                editBtn.style.display = "none"
                saveBtn.style.display = "inline-block"


            })

            saveBtn.addEventListener("click", async function () {
                saveBtn.innerText = "Saving.."
                saveBtn.disabled = true
                let editValue = inp.value
                let response = await putData(obj.id, editValue)
                if (response.status === 200) {
                    editBtn.style.display = "inline-block"
                    saveBtn.style.display = "none"


                    inp.style.display = "none"
                    task.style.display = "inline"
                    fetchData()
                }

            })

            inpBox.value = ''
            secondBox.append(div)
        })
    }

}


async function postData() {
    let value = inpBox.value

    let objData = {
        text: value
    }
     addBtn.innerText = "Adding"
    addBtn.disabled = true

    let response = await fetch(API, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(objData)

    })

    addBtn.innerText = "Add"
    addBtn.disabled = false
    
    console.log(response)
    if (response.status === 201) {
       
        fetchData()
    }
}


async function deleteData(id) {
    let response = await fetch(`${API}/${id}`, {
        method: 'DELETE',
    })
    console.log(response)
    if (response.status === 200) {

        fetchData()
    }


}


async function putData(id, value) {
    let objData = {
        text: value
    }
    let response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(objData)

    })
    console.log(response)
    return response
}

fetchData()

