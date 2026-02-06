import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { FaArrowLeft } from 'react-icons/fa';

const Attendance = () => {
    const { employeeId } = useParams();
    const [attendance, setAttendance] = useState([]);
    const [employee, setEmployee] = useState(null); 
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState('');
    const [error, setError] = useState(null);
    const [month, setMonth] = useState(new Date().getMonth() + 1);
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        fetchData();
    }, [employeeId, month, year]);

    const fetchData = async () => {
        try {
            const attResponse = await api.get(`/attendance/${employeeId}?month=${month}&year=${year}`);
            setAttendance(attResponse.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch attendance records');
            setLoading(false);
        }
    };

    const handleMarkAttendance = async (e) => {
        e.preventDefault();
        if (!status) return;

        try {
            const today = new Date();            
            const dateString = today.toISOString().split('T')[0];

            await api.post('/attendance', {
                employeeId,
                date: dateString,
                status
            });

            fetchData(); 
            setStatus('');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to mark attendance');
        }
    };

    if (loading) return <div className="container" style={{ marginTop: '2rem' }}>Loading...</div>;

    return (
        <div className="container" style={{ maxWidth: '800px', marginTop: '2rem' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                <FaArrowLeft /> Back to List
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                <div>
                    <div className="card" style={{ padding: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Mark Today</h2>
                        <form onSubmit={handleMarkAttendance}>
                            <div className="form-group">
                                <label className="form-label">Status</label>
                                <select
                                    className="form-input"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    required
                                >
                                    <option value="">Select...</option>
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                </select>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                Mark Attendance
                            </button>
                        </form>
                    </div>
                </div>
                <div>
                    <div className="card">
                        <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Attendance History</h2>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <select
                                    value={month}
                                    onChange={(e) => setMonth(e.target.value)}
                                    className="form-input"
                                    style={{ width: 'auto', padding: '0.25rem 0.5rem' }}
                                >
                                    {Array.from({ length: 12 }, (_, i) => (
                                        <option key={i + 1} value={i + 1}>{new Date(0, i).toLocaleString('default', { month: 'short' })}</option>
                                    ))}
                                </select>
                                <select
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                    className="form-input"
                                    style={{ width: 'auto', padding: '0.25rem 0.5rem' }}
                                >
                                    {[2024, 2025, 2026].map(y => (
                                        <option key={y} value={y}>{y}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <table style={{ margin: 0 }}>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendance.length === 0 ? (
                                    <tr>
                                        <td colSpan="2" style={{ textAlign: 'center', padding: '1rem' }}>No records found.</td>
                                    </tr>
                                ) : (
                                    attendance.map((record) => (
                                        <tr key={record._id}>
                                            <td>{new Date(record.date).toLocaleDateString()}</td>
                                            <td>
                                                <span className={`status-badge ${record.status === 'Present' ? 'status-present' : 'status-absent'}`}>
                                                    {record.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Attendance;
