
import React from "react";
import { useParams, Link } from "react-router-dom";
import employees from "./employees";

function EmployeeDetails() {

  const { id } = useParams();

  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {
    return <h2>Employee Not Found</h2>;
  }

  return (
    <div className="details-container">

      <h1>Employee Details</h1>

      <h3>Name: {employee.name}</h3>

      <p>Employee ID: {employee.id}</p>

      <p>Department: {employee.department}</p>

      <p>Designation: {employee.designation}</p>

      <p>Email: {employee.email}</p>

      <p>Salary: ₹{employee.salary}</p>

      <Link to="/">Back to Dashboard</Link>

    </div>
  );
}

export default EmployeeDetails;
