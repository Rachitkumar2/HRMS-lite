import React, { useEffect, useState } from 'react';
import api from '../api';
import { FaUsers, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalEmployees: 0,
        presentToday: 0,
        absentToday: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/dashboard/summary');
                setStats(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Failed to fetch dashboard stats', err);
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="container" style={{ marginTop: '2rem' }}>Loading Dashboard...</div>;

    const Card = ({ title, count, icon, color, bgColor }) => (
        <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
                backgroundColor: bgColor,
                color: color,
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem'
            }}>
                {icon}
            </div>
            <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: '500' }}>{title}</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{count}</h3>
            </div>
        </div>
    );

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Dashboard</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <Card
                    title="Total Employees"
                    count={stats.totalEmployees}
                    icon={<FaUsers />}
                    color="#2563eb"
                    bgColor="#dbeafe"
                />
                <Card
                    title="Present Today"
                    count={stats.presentToday}
                    icon={<FaCheckCircle />}
                    color="#16a34a"
                    bgColor="#dcfce7"
                />
                <Card
                    title="Absent Today"
                    count={stats.absentToday}
                    icon={<FaTimesCircle />}
                    color="#dc2626"
                    bgColor="#fee2e2"
                />
            </div>
        </div>
    );
};

export default Dashboard;
