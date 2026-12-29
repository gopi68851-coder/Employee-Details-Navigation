
import React from "react";
import { Link } from "react-router-dom";
import employees from "./employees";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Employee Management Dashboard</h1>

      <h2>Employee List</h2>

      <div className="employee-list">
        {employees.map((employee) => (
          <div className="employee-card" key={employee.id}>
            <h3>{employee.name}</h3>

            <p>Employee ID: {employee.id}</p>
            <p>Department: {employee.department}</p>

            <Link to={`/employee/${employee.id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
