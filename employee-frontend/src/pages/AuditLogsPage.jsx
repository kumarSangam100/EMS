import React, { useEffect, useState } from 'react';
import AuditService from '../services/AuditService';

const AuditLogsPage = () => {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        AuditService.getAll().then(res => setLogs(res.data)).catch(console.error);
    }, []);

    return (
        <div className="container mt-4">
            <h2>System Audit Logs</h2>
            <div className="card shadow-sm mt-3">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>Action</th>
                                <th>User</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map(log => (
                                <tr key={log.id}>
                                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                                    <td><span className="badge bg-secondary">{log.action}</span></td>
                                    <td>{log.username}</td>
                                    <td>{log.details}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AuditLogsPage;
