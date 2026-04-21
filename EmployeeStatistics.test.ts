import { beforeEach, describe, expect, test } from "vitest";
import type { Employee } from "./employee.js";
import { EmployeeStatistics } from "./EmployeeStatistics.js";

let lista: Employee[] = [];

beforeEach(()=>{
    lista =[
        {name: "László", age: 21, salary: 2500},
        {name: "Lili", age: 34, salary: 4500},
        {name: "Tamás", age: 26, salary: 6000}
    ];
});

test("constructor(): Üres listánál hábát dob", ()=>{
    expect(()=>new EmployeeStatistics([])).toThrow("A dolgózók lista üres")
})


describe("getMaxSalary()", ()=>{
    test("getMaxSalary(): helyes értéket ad", ()=>{
        const maxSalary = new EmployeeStatistics(lista)
        expect(maxSalary.getMaxSalary()).toBe(6000)
    })

    test("getMaxSalary(): másik lista esetén is jól működik", ()=>{
        const testList: Employee[] = [
            {name: "név1", age: 23, salary: 1300},
            {name: "név2", age: 25, salary: 7800}
        ]

        const maxSalary = new EmployeeStatistics(testList)
        expect(maxSalary.getMaxSalary()).toBe(7800)
    })
})

describe("getAverageAge()", ()=>{
    test("getAverageAge(): helyes értéket ad", ()=>{
        const adat = new EmployeeStatistics(lista)
        expect(adat.getAverageAge()).toBeCloseTo(27, 1)
    })

    test("getAverageAge(): más list esetén is jól működik", ()=>{
        const testList: Employee[] = [
            {name: "név1", age: 20, salary: 3000},
            {name: "név2", age: 30, salary:4000}
        ]
        const adat = new EmployeeStatistics(testList)
        expect(adat.getAverageAge()).toBeCloseTo(25,1)
    })
})

describe("getHihgestPaidEmployee()", ()=>{
    test("getHihgestPaidEmployee(): helyesen működik", ()=>{
        const adat = new EmployeeStatistics(lista)
        expect(adat.getHighestPaidEmployee().name).toBe("Tamás")
    })

    test("getHihgestPaidEmployee(): más lista esetén is jól működik", ()=>{
        const testList: Employee[] = [
            {name: "név1", age: 34, salary: 5000},
            {name: "név2", age: 26, salary: 1000}
        ]
        const adat = new EmployeeStatistics(testList)
        expect(adat.getHighestPaidEmployee().name).toBe("név1")
    })
})

describe("countEmployeesOverSalary()", ()=>{
    test("countEmployeesOverSalary(): 3000 felettiek száma", ()=>{
        const adat = new EmployeeStatistics(lista)
        expect(adat.countEmployeesOverSalary(3000)).toBe(2)
    })

    test("countEmployeesOverSalary(): 5000 felettiek száma", ()=>{
        const adat = new EmployeeStatistics(lista)
        expect(adat.countEmployeesOverSalary(5000)).toBe(1)
    })

    test("countEmployeesOverSalary(): 7000 felettiek száma", ()=>{
        const adat = new EmployeeStatistics(lista)
        expect(adat.countEmployeesOverSalary(7000)).toBe(0)
    })
})

