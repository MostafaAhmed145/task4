

let task_input = document.querySelector("form .task-input")
let day_input  = document.querySelector("form .day-input")

let table = document.querySelector("table tbody")



let tasksList = []

function displayTask() {
    let content = ""

    for (let i = 0; i < tasksList.length; i++) {

        content += `
        
            <tr>
                <td>
                    ${tasksList[i].task}
                </td>
                <td>
                    ${tasksList[i].day}
                </td>
                <td>
                    <button onclick="deletTask(${[i]})"  class=" btn btn-danger btn-sm">حذف</button>
                </td>
            </tr>
        
        `
    }

    table.innerHTML = content
}

function addTask() {


    let task = task_input.value.trim()
    let day = day_input.value.trim()


    tasksList.push( {task : task , day : day} )

    task_input.value = ""
    day_input.value = ""
    displayTask()

}



function deletTask(indexTask) {
    console.log(tasksList);
    tasksList.splice( indexTask , 1  )
    displayTask()
}

 