import React from "react";

type EmployeeProps = {
  name: string;
  age: number;
  department: string;
};

const EmployeeCard = ({ name, age, department }: EmployeeProps) => {
  return (
    <div className="border p-4 m-3 rounded-2xl shadow-md bg-gray-50 w-64">
      <h2 className="text-xl font-semibold text-blue-700">{name}</h2>
      <p className="text-gray-700">Age: {age}</p>
      <p className="text-gray-700">Department: {department}</p>
    </div>
  );
};

export default EmployeeCard;
