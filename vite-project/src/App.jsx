import React from "react";
import Employee from "./components/Employee";
const App = () => {
  const employees = [
    { name: "John Doe", age: 28, department: "Engineering" },
    { name: "Jane Smith", age: 32, department: "Marketing" },
    { name: "Michael Brown", age: 41, department: "Human Resources" },
    { name: "Sarah Johnson", age: 26, department: "Design" },
    { name: "David Lee", age: 35, department: "Finance" },
  ];

  return (
    <div className="flex flex-wrap justify-center items-center min-h-screen bg-gray-100">
      {employees.slice(0, 3).map((emp, index) => (
        <Employee
          key={index}
          name={emp.name}
          age={emp.age}
          department={emp.department}
        />
      ))}
    </div>
  );
};

export default App;
