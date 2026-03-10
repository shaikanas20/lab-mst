import { useSelector, useDispatch } from "react-redux";
import { toggleAttendance, removeRsvp } from "../redux/slices/rsvpSlice";
import { useAppContext } from "../context/AppContext";
import { useMemo, useState } from "react";

function Reports() {
    const rsvps = useSelector((state) => state.rsvp.rsvps);
    const dispatch = useDispatch();
    const { theme, user } = useAppContext();
    const isDark = theme === 'dark';

    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('asc');

    // useMemo — Department summary statistics
    const departmentSummary = useMemo(() => {
        const summary = {};
        rsvps.forEach(rsvp => {
            if (!summary[rsvp.department]) {
                summary[rsvp.department] = { total: 0, attending: 0, notAttending: 0 };
            }
            summary[rsvp.department].total += 1;
            if (rsvp.attending) {
                summary[rsvp.department].attending += 1;
            } else {
                summary[rsvp.department].notAttending += 1;
            }
        });
        return Object.entries(summary).map(([dept, stats]) => ({
            department: dept,
            ...stats,
            attendanceRate: stats.total > 0 ? Math.round((stats.attending / stats.total) * 100) : 0
        }));
    }, [rsvps]);

    // useMemo — Overall stats
    const overallStats = useMemo(() => {
        const total = rsvps.length;
        const attending = rsvps.filter(r => r.attending).length;
        const notAttending = total - attending;
        const attendanceRate = total > 0 ? Math.round((attending / total) * 100) : 0;
        const departments = new Set(rsvps.map(r => r.department)).size;

        return { total, attending, notAttending, attendanceRate, departments };
    }, [rsvps]);

    // useMemo — Sorted RSVP list
    const sortedRsvps = useMemo(() => {
        const sorted = [...rsvps].sort((a, b) => {
            let valA = a[sortBy];
            let valB = b[sortBy];

            if (typeof valA === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }
            if (typeof valA === 'boolean') {
                valA = valA ? 1 : 0;
                valB = valB ? 1 : 0;
            }

            if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
        return sorted;
    }, [rsvps, sortBy, sortOrder]);

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortOrder('asc');
        }
    };

    const getSortIcon = (field) => {
        if (sortBy !== field) return '↕️';
        return sortOrder === 'asc' ? '⬆️' : '⬇️';
    };

    return (
        <div className={`container my-5 ${isDark ? 'text-light' : ''}`}>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div>
                    <h2 className="mb-1">📋 Reports Dashboard</h2>
                    <p className={`mb-0 ${isDark ? 'text-light opacity-75' : 'text-muted'}`}>
                        <small>Experiment 5 — Redux Toolkit + useContext + useMemo</small>
                    </p>
                </div>
                <div className="d-flex gap-2 align-items-center">
                    <span className="badge bg-info text-dark">
                        👤 {user.name} ({user.role})
                    </span>
                    <span className={`badge ${isDark ? 'bg-warning text-dark' : 'bg-dark'}`}>
                        🎨 {theme} mode
                    </span>
                </div>
            </div>

            {/* Overall Stats Cards */}
            <div className="row mb-4 g-3">
                <div className="col-6 col-lg-2">
                    <div className={`card text-center shadow-sm border-0 ${isDark ? 'bg-dark' : ''}`} style={{ borderLeft: '4px solid #0d6efd !important', borderLeftStyle: 'solid', borderLeftWidth: '4px', borderLeftColor: '#0d6efd' }}>
                        <div className="card-body py-3">
                            <div className="text-primary fw-bold fs-3">{overallStats.total}</div>
                            <small className="text-muted">Total</small>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-lg-2">
                    <div className={`card text-center shadow-sm border-0 ${isDark ? 'bg-dark' : ''}`} style={{ borderLeft: '4px solid #198754', borderLeftStyle: 'solid', borderLeftWidth: '4px', borderLeftColor: '#198754' }}>
                        <div className="card-body py-3">
                            <div className="text-success fw-bold fs-3">{overallStats.attending}</div>
                            <small className="text-muted">Attending</small>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-lg-2">
                    <div className={`card text-center shadow-sm border-0 ${isDark ? 'bg-dark' : ''}`} style={{ borderLeft: '4px solid #dc3545', borderLeftStyle: 'solid', borderLeftWidth: '4px', borderLeftColor: '#dc3545' }}>
                        <div className="card-body py-3">
                            <div className="text-danger fw-bold fs-3">{overallStats.notAttending}</div>
                            <small className="text-muted">Not Attending</small>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-lg-3">
                    <div className={`card text-center shadow-sm border-0 ${isDark ? 'bg-dark' : ''}`} style={{ borderLeft: '4px solid #ffc107', borderLeftStyle: 'solid', borderLeftWidth: '4px', borderLeftColor: '#ffc107' }}>
                        <div className="card-body py-3">
                            <div className="text-warning fw-bold fs-3">{overallStats.attendanceRate}%</div>
                            <small className="text-muted">Attendance Rate</small>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-lg-3">
                    <div className={`card text-center shadow-sm border-0 ${isDark ? 'bg-dark' : ''}`} style={{ borderLeft: '4px solid #0dcaf0', borderLeftStyle: 'solid', borderLeftWidth: '4px', borderLeftColor: '#0dcaf0' }}>
                        <div className="card-body py-3">
                            <div className="text-info fw-bold fs-3">{overallStats.departments}</div>
                            <small className="text-muted">Departments</small>
                        </div>
                    </div>
                </div>
            </div>

            {/* Department Breakdown */}
            <div className={`card mb-4 shadow-sm ${isDark ? 'bg-dark border-secondary' : ''}`}>
                <div className="card-header bg-transparent">
                    <h5 className="mb-0">🏢 Department Breakdown</h5>
                </div>
                <div className="card-body">
                    {departmentSummary.length > 0 ? (
                        <div className="table-responsive">
                            <table className={`table ${isDark ? 'table-dark' : ''} table-hover mb-0`}>
                                <thead>
                                    <tr>
                                        <th>Department</th>
                                        <th className="text-center">Total</th>
                                        <th className="text-center">Attending</th>
                                        <th className="text-center">Not Attending</th>
                                        <th>Attendance Rate</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {departmentSummary.map((dept, index) => (
                                        <tr key={index}>
                                            <td className="fw-semibold">{dept.department}</td>
                                            <td className="text-center">
                                                <span className="badge bg-primary">{dept.total}</span>
                                            </td>
                                            <td className="text-center">
                                                <span className="badge bg-success">{dept.attending}</span>
                                            </td>
                                            <td className="text-center">
                                                <span className="badge bg-danger">{dept.notAttending}</span>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="progress flex-grow-1" style={{ height: '8px' }}>
                                                        <div
                                                            className={`progress-bar ${dept.attendanceRate >= 75 ? 'bg-success' : dept.attendanceRate >= 50 ? 'bg-warning' : 'bg-danger'}`}
                                                            style={{ width: `${dept.attendanceRate}%` }}
                                                        ></div>
                                                    </div>
                                                    <small className="fw-bold" style={{ minWidth: '40px' }}>{dept.attendanceRate}%</small>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-center text-muted mb-0">No department data available</p>
                    )}
                </div>
            </div>

            {/* Detailed RSVP Report with Toggle Attendance */}
            <div className={`card shadow-sm ${isDark ? 'bg-dark border-secondary' : ''}`}>
                <div className="card-header bg-transparent d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">📝 Detailed RSVP Report</h5>
                    <small className="text-muted">{sortedRsvps.length} records • Click headers to sort</small>
                </div>
                <div className="card-body">
                    {sortedRsvps.length > 0 ? (
                        <div className="table-responsive">
                            <table className={`table ${isDark ? 'table-dark' : ''} table-hover mb-0`}>
                                <thead>
                                    <tr>
                                        <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                                            Name {getSortIcon('name')}
                                        </th>
                                        <th onClick={() => handleSort('uid')} style={{ cursor: 'pointer' }}>
                                            UID {getSortIcon('uid')}
                                        </th>
                                        <th onClick={() => handleSort('department')} style={{ cursor: 'pointer' }}>
                                            Department {getSortIcon('department')}
                                        </th>
                                        <th onClick={() => handleSort('email')} style={{ cursor: 'pointer' }}>
                                            Email {getSortIcon('email')}
                                        </th>
                                        <th onClick={() => handleSort('attending')} style={{ cursor: 'pointer' }}>
                                            Attendance {getSortIcon('attending')}
                                        </th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedRsvps.map((rsvp) => (
                                        <tr key={rsvp.id}>
                                            <td className="fw-semibold">{rsvp.name}</td>
                                            <td><code>{rsvp.uid}</code></td>
                                            <td>{rsvp.department}</td>
                                            <td>{rsvp.email}</td>
                                            <td>
                                                <div className="form-check form-switch">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        checked={rsvp.attending}
                                                        onChange={() => dispatch(toggleAttendance(rsvp.id))}
                                                        id={`attendance-${rsvp.id}`}
                                                    />
                                                    <label className="form-check-label" htmlFor={`attendance-${rsvp.id}`}>
                                                        <span className={`badge ${rsvp.attending ? 'bg-success' : 'bg-secondary'}`}>
                                                            {rsvp.attending ? '✅ Yes' : '❌ No'}
                                                        </span>
                                                    </label>
                                                </div>
                                            </td>
                                            <td>
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => dispatch(removeRsvp(rsvp.id))}
                                                >
                                                    🗑️
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-4">
                            <p className="text-muted fs-5">No RSVPs registered yet</p>
                            <a href="/rsvp" className="btn btn-primary">Register Now →</a>
                        </div>
                    )}
                </div>
            </div>

            {/* Tech Info Footer */}
            <div className={`card mt-4 shadow-sm ${isDark ? 'bg-dark border-secondary' : 'bg-light'}`}>
                <div className="card-body py-2">
                    <div className="row text-center">
                        <div className="col-md-4">
                            <small><strong>🔧 Redux Toolkit</strong> — useSelector + useDispatch</small>
                        </div>
                        <div className="col-md-4">
                            <small><strong>🧠 useMemo</strong> — departmentSummary, overallStats, sortedRsvps</small>
                        </div>
                        <div className="col-md-4">
                            <small><strong>🎨 useContext</strong> — theme: {theme}, user: {user.name}</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reports;
