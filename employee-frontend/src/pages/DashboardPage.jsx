import React, { useEffect, useState } from 'react';
import DashboardService from '../services/DashboardService';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useAuth } from '../context/AuthContext';
import EmployeeList from '../components/EmployeeList';
import DepartmentList from '../components/DepartmentList';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardPage = () => {
    const [stats, setStats] = useState({ totalEmployees: 0, totalDepartments: 0 });
    const [activeTab, setActiveTab] = useState('overview');
    const { user } = useAuth();

    useEffect(() => {
        DashboardService.getStats().then(res => setStats(res.data)).catch(console.error);
    }, []);

    const data = {
        labels: ['Employees', 'Departments'],
        datasets: [
            {
                label: 'Count',
                data: [stats.totalEmployees, stats.totalDepartments],
                backgroundColor: ['rgba(54, 162, 235, 0.5)', 'rgba(75, 192, 192, 0.5)'],
                borderColor: ['rgba(54, 162, 235, 1)', 'rgba(75, 192, 192, 1)'],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="container mt-4">
            <h2>Welcome to your Dashboard, {user?.fullName}</h2>

            <ul className="nav nav-tabs mt-4 mb-3">
                <li className="nav-item">
                    <button className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
                        Overview
                    </button>
                </li>
                {user?.role === 'ROLE_HR' && (
                    <>
                        <li className="nav-item">
                            <button className={`nav-link ${activeTab === 'employees' ? 'active' : ''}`} onClick={() => setActiveTab('employees')}>
                                Manage Employees
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className={`nav-link ${activeTab === 'departments' ? 'active' : ''}`} onClick={() => setActiveTab('departments')}>
                                Manage Departments
                            </button>
                        </li>
                    </>
                )}
            </ul>

            {activeTab === 'overview' && (
                <>
                    <div className="row mt-4">
                        <div className="col-md-6 mb-3">
                            <div className="card shadow-sm text-center bg-primary text-white" style={{cursor: 'pointer'}} onClick={() => user?.role === 'ROLE_HR' && setActiveTab('employees')}>
                                <div className="card-body">
                                    <h3>{stats.totalEmployees}</h3>
                                    <p className="mb-0">Total Employees</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mb-3">
                            <div className="card shadow-sm text-center bg-success text-white" style={{cursor: 'pointer'}} onClick={() => user?.role === 'ROLE_HR' && setActiveTab('departments')}>
                                <div className="card-body">
                                    <h3>{stats.totalDepartments}</h3>
                                    <p className="mb-0">Total Departments</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-4 justify-content-center">
                        <div className="col-md-8">
                            <div className="card shadow-sm">
                                <div className="card-body">
                                    <h4 className="card-title text-center">Overview Chart</h4>
                                    <Bar data={data} />
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'employees' && user?.role === 'ROLE_HR' && <EmployeeList />}
            {activeTab === 'departments' && user?.role === 'ROLE_HR' && <DepartmentList />}

        </div>
    );
};

export default DashboardPage;
