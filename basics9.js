class Employee{
    constructor(empid , empname, empsalary)
    {
        this.empid = empid
        this.empname = empname
        this.empsalary = empsalary
    }
    getempid()
    {
        return empid
    }
    setempid(empid)
    {
        this.empid=empid
    }
    getempname()
    {
        return empname
    }
    setempname(empname)
    {
        this.empname=this.empname
    }
    getempsalary()
    {
        return this.empsalary
    }
    setempsalary(empsalary)
    {
     this.empsalary = this.empsalary
    }
}
let employee = new Employee(1 , "john" , 25000)
console.log(employee.empid)
console.log(employee.empname)
console.log(employee.empsalary)
employee.setempid(2)
console.log(employee)
