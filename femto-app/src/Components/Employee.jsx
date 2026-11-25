import React from "react";
import { useState } from "react";
function EmployeeList(){
const employees = [
    {
        id: 1,
        name: "Askar",
        email: "askar@gmail.com",
        department: "IT"
    },
    {
        id: 2,
        name: "Rahul",
        email: "rahul@gmail.com",
        department: "HR"
    },
    {
        id: 3,
        name: "Arun",
        email: "arun@gmail.com",
        department: "IT"
    }
];
const[search, setSearch]= useState("");
const[department, setDepartment] = useState("All");
const filteredEmployees = employees.filter((emp) => {

    const matchesSearch = emp.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesDepartment =
        department === "All" ||
        emp.department === department;

    return matchesSearch && matchesDepartment;

});
 return (
        <div>

            <h1>Employee List</h1>

            <input
                type="text"
                placeholder="Search employee..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
            >
                <option value="All">All Departments</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
            </select>

            <h2>Employees</h2>

            {filteredEmployees.length > 0 ? (

                filteredEmployees.map((emp) => (

                    <div key={emp.id}>
                        <h3>{emp.name}</h3>
                        <p>{emp.email}</p>
                        <p>{emp.department}</p>
                        <hr />
                    </div>

                ))

            ) : (
                <h3>No Employees Found</h3>
            )}

        </div>
    );
}
export default EmployeeList;