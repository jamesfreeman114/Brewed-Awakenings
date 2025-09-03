import { getEmployees, getOrders } from "./database.js"

const employees = getEmployees()

export const Employees = () => {
    let html = "<ul>"

    for (const employee of employees) {
        html += `<li
                  data-type="employee"
                  data-id="${employee.id}">
                  ${employee.name}</li>`
    }

    html += "</ul>"

    return html
}

document.addEventListener(
    "click",
    (clickEvent) => {
     const employeeClick = clickEvent.target 
   
     
     if (employeeClick.dataset.type === "employee") {
        const employeeId = employeeClick.dataset.id
        let orderCounter = 0
        const orders = getOrders()

        for (const employee of employees) {
        if(parseInt(employeeId) === employee.id) {
            for (const order of orders) {
                if (order.employeeId === parseInt(employeeId)) {
                    orderCounter ++
                } 
            }
            window.alert(`${employee.name} sold ${orderCounter} products.`)   
            }  
        }
    }
})



