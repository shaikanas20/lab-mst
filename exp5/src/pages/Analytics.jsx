import { useSelector, useDispatch } from "react-redux";
import { removeRsvp, clearAllRsvps } from "../redux/slices/rsvpSlice";
import { useAppContext } from "../context/AppContext";
import { useMemo, useState } from "react";

function Analytics() {
  const rsvps = useSelector((state) => state.rsvp.rsvps);
  const dispatch = useDispatch();
  const { theme, user } = useAppContext();

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('table');

  const isDark = theme === 'dark';

  // useMemo for computed analytics data
  const analyticsData = useMemo(() => {
    let filteredData = rsvps;

    // Apply search filter
    if (search) {
      filteredData = filteredData.filter(rsvp =>
        rsvp.name.toLowerCase().includes(search.toLowerCase()) ||
        rsvp.uid.toLowerCase().includes(search.toLowerCase()) ||
        rsvp.department.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Apply department filter
    if (filter !== 'all') {
      filteredData = filteredData.filter(rsvp => rsvp.department === filter);
    }

    // Calculate statistics
    const departmentCounts = rsvps.reduce((acc, rsvp) => {
      acc[rsvp.department] = (acc[rsvp.department] || 0) + 1;
      return acc;
    }, {});

    const totalRegistrations = rsvps.length;
    const uniqueDepartments = Object.keys(departmentCounts).length;
    const attendingCount = rsvps.filter(r => r.attending).length;

    return {
      filteredData,
      departmentCounts,
      totalRegistrations,
      uniqueDepartments,
      attendingCount
    };
  }, [rsvps, search, filter]);

  // useMemo for department chart data
  const chartData = useMemo(() => {
    const maxCount = Math.max(...Object.values(analyticsData.departmentCounts), 1);
    return Object.entries(analyticsData.departmentCounts).map(([dept, count]) => ({
      department: dept,
      count,
      percentage: Math.round((count / maxCount) * 100)
    }));
  }, [analyticsData.departmentCounts]);

  const handleDelete = (id) => {
    dispatch(removeRsvp(id));
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all RSVPs?')) {
      dispatch(clearAllRsvps());
    }
  };

  return (
    <div className={`container my-5 ${isDark ? 'text-light' : ''}`}>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2>📊 Analytics Dashboard</h2>
        <div>
          <span className="badge bg-primary me-2">
            User: {user.name}
          </span>
          <span className={`badge ${isDark ? 'bg-warning text-dark' : 'bg-dark'}`}>
            Theme: {theme}
          </span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="row mb-4 g-3">
        <div className="col-md-3">
          <div className={`card ${isDark ? 'bg-dark border-secondary' : 'bg-light'} shadow-sm h-100`}>
            <div className="card-body text-center">
              <h6 className="card-title text-muted">Total Registrations</h6>
              <h2 className="text-primary fw-bold">{analyticsData.totalRegistrations}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className={`card ${isDark ? 'bg-dark border-secondary' : 'bg-light'} shadow-sm h-100`}>
            <div className="card-body text-center">
              <h6 className="card-title text-muted">Departments</h6>
              <h2 className="text-success fw-bold">{analyticsData.uniqueDepartments}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className={`card ${isDark ? 'bg-dark border-secondary' : 'bg-light'} shadow-sm h-100`}>
            <div className="card-body text-center">
              <h6 className="card-title text-muted">Attending</h6>
              <h2 className="text-warning fw-bold">{analyticsData.attendingCount}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className={`card ${isDark ? 'bg-dark border-secondary' : 'bg-light'} shadow-sm h-100`}>
            <div className="card-body text-center">
              <h6 className="card-title text-muted">Filtered Results</h6>
              <h2 className="text-info fw-bold">{analyticsData.filteredData.length}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Department Distribution Chart */}
      <div className={`card mb-4 ${isDark ? 'bg-dark border-secondary' : 'bg-light'} shadow-sm`}>
        <div className="card-body">
          <h5 className="card-title mb-3">📈 Department Distribution</h5>
          <div className="row">
            {chartData.map((item, index) => (
              <div key={index} className="col-md-6 mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>{item.department}</span>
                  <span className="badge bg-secondary">{item.count}</span>
                </div>
                <div className="progress" style={{ height: '20px' }}>
                  <div
                    className="progress-bar progress-bar-striped progress-bar-animated"
                    style={{ width: `${item.percentage}%` }}
                  >
                    {item.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <div className={`card mb-4 ${isDark ? 'bg-dark border-secondary' : 'bg-light'} shadow-sm`}>
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-6">
              <input
                type="text"
                className={`form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
                placeholder="🔍 Search by name, UID, or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <select
                className={`form-select ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </select>
            </div>
            <div className="col-md-2">
              <button
                className="btn btn-outline-secondary w-100"
                onClick={() => setViewMode(viewMode === 'table' ? 'cards' : 'table')}
              >
                {viewMode === 'table' ? '🃏 Cards' : '📋 Table'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-4">
        <button
          className="btn btn-danger me-2"
          onClick={handleClearAll}
          disabled={analyticsData.totalRegistrations === 0}
        >
          🗑️ Clear All RSVPs
        </button>
      </div>

      {/* RSVP Data Table */}
      {viewMode === 'table' ? (
        <div className={`card ${isDark ? 'bg-dark border-secondary' : 'bg-light'} shadow-sm`}>
          <div className="card-body">
            <h5 className="card-title mb-3">📋 RSVP Registrations</h5>
            <div className="table-responsive">
              <table className={`table ${isDark ? 'table-dark' : ''} table-hover`}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>UID</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.filteredData.length > 0 ? (
                    analyticsData.filteredData.map((rsvp) => (
                      <tr key={rsvp.id}>
                        <td>{rsvp.id}</td>
                        <td>{rsvp.name}</td>
                        <td>{rsvp.uid}</td>
                        <td>{rsvp.email}</td>
                        <td>{rsvp.department}</td>
                        <td>
                          <span className={`badge ${rsvp.attending ? 'bg-success' : 'bg-secondary'}`}>
                            {rsvp.attending ? 'Attending' : 'Not Attending'}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(rsvp.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center">No records found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {analyticsData.filteredData.length > 0 ? (
            analyticsData.filteredData.map((rsvp) => (
              <div key={rsvp.id} className="col-md-4">
                <div className={`card h-100 shadow-sm ${isDark ? 'bg-dark border-secondary' : ''}`}>
                  <div className="card-body">
                    <h5 className="card-title">{rsvp.name}</h5>
                    <p className="card-text">
                      <strong>UID:</strong> {rsvp.uid}<br />
                      <strong>Email:</strong> {rsvp.email}<br />
                      <strong>Department:</strong> {rsvp.department}<br />
                      <strong>Contact:</strong> {rsvp.contact}<br />
                      <span className={`badge mt-1 ${rsvp.attending ? 'bg-success' : 'bg-secondary'}`}>
                        {rsvp.attending ? 'Attending' : 'Not Attending'}
                      </span>
                    </p>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(rsvp.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>No records found</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Analytics;
