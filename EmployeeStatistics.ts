import type { Employee } from "./employee.js";

export class EmployeeStatistics {

    employees: Employee[]


    constructor(employees: Employee[]){
        
        this.employees = employees;
        
        if(!employees || employees.length === 0){
            throw new Error("Ez a lista üres")
        }
    }


    getMaxSalary():number{
        let max = 0
        for(let i of this.employees){
            if(i.salary>max){
                i.salary = max
            }
        }
        return max;
    }

    getAverageAge():number{
        let ossz = 0
        for(let i of this.employees){
            ossz+=i.age
        }
        return ossz/this.employees.length
    }

    getHighestPaidEmployee(): Employee{
        let max = this.employees[0]
        if(max==undefined){
            throw new Error("Ez a lista üres")
        }

        for(const i of this.employees){
            if(i.salary > max?.salary){
                max=i;
            }
        }
        return max
    }

     countEmployeesOverSalary(salary: number): number{
        let count = 0;
        
        for(const i of this.employees){
            if(i.salary>salary){
                count++
            }
        }

        return count
     }
}