import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { FaPlus, FaTrash, FaCalendarCheck, FaSearch } from 'react-icons/fa';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await api.get('/employees');
            setEmployees(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch employees');
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await api.delete(`/employees/${id}`);
                setEmployees(employees.filter(emp => emp._id !== id));
            } catch (err) {
                alert('Failed to delete employee');
            }
        }
    };

    if (loading) return <div className="container" style={{ marginTop: '2rem' }}>Loading...</div>;

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '2rem 0' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Employees</h1>
                </div>
                <Link to="/add-employee" className="btn btn-primary">
                    <FaPlus /> Add Employee
                </Link>
            </div>

            {error && <div style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>{error}</div>}

            <div className="card table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Email</th>
                            <th>Total Present</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>
                                    No employees found. Add one to get started.
                                </td>
                            </tr>
                        ) : (
                            employees.map((employee) => (
                                <tr key={employee._id}>
                                    <td style={{ fontWeight: '500' }}>{employee.employeeId}</td>
                                    <td>{employee.name}</td>
                                    <td>
                                        <span style={{
                                            background: '#f1f5f9',
                                            padding: '2px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.8rem'
                                        }}>
                                            {employee.department}
                                        </span>
                                    </td>
                                    <td>{employee.email}</td>
                                    <td>
                                        <span style={{ fontWeight: 'bold', color: '#166534' }}>{employee.totalPresent || 0}</span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <Link
                                                to={`/attendance/${employee._id}`}
                                                className="btn"
                                                style={{
                                                    background: 'none',
                                                    color: 'var(--primary-color)',
                                                    border: '1px solid var(--border-color)',
                                                    padding: '0.25rem 0.5rem'
                                                }}
                                                title="Attendance"
                                            >
                                                <FaCalendarCheck />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(employee._id)}
                                                className="btn"
                                                style={{
                                                    background: 'none',
                                                    color: 'var(--danger-color)',
                                                    border: '1px solid var(--border-color)',
                                                    padding: '0.25rem 0.5rem'
                                                }}
                                                title="Delete"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeeList;
