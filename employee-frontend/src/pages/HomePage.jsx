import { useState } from "react";
import EmployeeList from "../components/EmployeeList";
import DepartmentList from "../components/DepartmentList";

function HomePage() {
  const [activeTab, setActiveTab] = useState("employees");

  return (
    <div className="container mt-4">
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'employees' ? 'active' : ''}`} onClick={() => setActiveTab('employees')}>
            Employees
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'departments' ? 'active' : ''}`} onClick={() => setActiveTab('departments')}>
            Departments
          </button>
        </li>
      </ul>

      {activeTab === 'employees' && <EmployeeList />}
      {activeTab === 'departments' && <DepartmentList />}
    </div>
  );
}
export default HomePage;