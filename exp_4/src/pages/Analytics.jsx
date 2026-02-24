import { useAppContext } from "../context/AppContext";
import { useMemo, useReducer } from "react";

// Local reducer for analytics page-specific state
function analyticsReducer(state, action) {
  switch (action.type) {
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'TOGGLE_VIEW':
      return { ...state, viewMode: state.viewMode === 'table' ? 'cards' : 'table' };
    default:
      return state;
  }
}

const initialAnalyticsState = {
  filter: 'all',
  search: '',
  viewMode: 'table'
};

function Analytics() {
  const { state, dispatch } = useAppContext();
  const [analyticsState, analyticsDispatch] = useReducer(analyticsReducer, initialAnalyticsState);

  // useMemo for computed analytics data
  const analyticsData = useMemo(() => {
    let filteredData = state.rsvps;

    // Apply search filter
    if (analyticsState.search) {
      filteredData = filteredData.filter(rsvp =>
        rsvp.name.toLowerCase().includes(analyticsState.search.toLowerCase()) ||
        rsvp.uid.toLowerCase().includes(analyticsState.search.toLowerCase()) ||
        rsvp.department.toLowerCase().includes(analyticsState.search.toLowerCase())
      );
    }

    // Apply department filter
    if (analyticsState.filter !== 'all') {
      filteredData = filteredData.filter(rsvp => rsvp.department === analyticsState.filter);
    }

    // Calculate statistics
    const departmentCounts = state.rsvps.reduce((acc, rsvp) => {
      acc[rsvp.department] = (acc[rsvp.department] || 0) + 1;
      return acc;
    }, {});

    const totalRegistrations = state.rsvps.length;
    const uniqueDepartments = Object.keys(departmentCounts).length;

    return {
      filteredData,
      departmentCounts,
      totalRegistrations,
      uniqueDepartments
    };
  }, [state.rsvps, analyticsState.search, analyticsState.filter]);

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
    dispatch({ type: 'REMOVE_RSVP', payload: id });
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all RSVPs?')) {
      dispatch({ type: 'CLEAR_RSVP' });
    }
  };

  const isDark = state.theme === 'dark';

  return (
    <div className={`container my-5 ${isDark ? 'text-light' : ''}`}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📊 Analytics Dashboard</h2>
        <div>
          <span className="badge bg-primary me-2">
            User: {state.user.name}
          </span>
          <span className={`badge ${isDark ? 'bg-warning' : 'bg-dark'}`}>
            Theme: {state.theme}
          </span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className={`card ${isDark ? 'bg-dark' : 'bg-light'} shadow`}>
            <div className="card-body text-center">
              <h5 className="card-title">Total Registrations</h5>
              <h2 className="text-primary">{analyticsData.totalRegistrations}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className={`card ${isDark ? 'bg-dark' : 'bg-light'} shadow`}>
            <div className="card-body text-center">
              <h5 className="card-title">Departments</h5>
              <h2 className="text-success">{analyticsData.uniqueDepartments}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className={`card ${isDark ? 'bg-dark' : 'bg-light'} shadow`}>
            <div className="card-body text-center">
              <h5 className="card-title">Filtered Results</h5>
              <h2 className="text-info">{analyticsData.filteredData.length}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Department Distribution Chart */}
      <div className={`card mb-4 ${isDark ? 'bg-dark' : 'bg-light'}`}>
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
                    className="progress-bar progress-bar-striped"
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
      <div className={`card mb-4 ${isDark ? 'bg-dark' : 'bg-light'}`}>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Search by name, UID, or department..."
                value={analyticsState.search}
                onChange={(e) => analyticsDispatch({ type: 'SET_SEARCH', payload: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <select
                className="form-select"
                value={analyticsState.filter}
                onChange={(e) => analyticsDispatch({ type: 'SET_FILTER', payload: e.target.value })}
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
                onClick={() => analyticsDispatch({ type: 'TOGGLE_VIEW' })}
              >
                {analyticsState.viewMode === 'table' ? 'Cards' : 'Table'} View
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
          Clear All RSVPs
        </button>
      </div>

      {/* RSVP Data Table */}
      {analyticsState.viewMode === 'table' ? (
        <div className={`card ${isDark ? 'bg-dark' : 'bg-light'}`}>
          <div className="card-body">
            <h5 className="card-title mb-3">📋 RSVP Registrations</h5>
            <div className="table-responsive">
              <table className={`table ${isDark ? 'table-dark' : ''}`}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>UID</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Contact</th>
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
                        <td>{rsvp.contact}</td>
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
        <div className="row">
          {analyticsData.filteredData.length > 0 ? (
            analyticsData.filteredData.map((rsvp) => (
              <div key={rsvp.id} className="col-md-4 mb-3">
                <div className={`card ${isDark ? 'bg-dark' : ''}`}>
                  <div className="card-body">
                    <h5 className="card-title">{rsvp.name}</h5>
                    <p className="card-text">
                      <strong>UID:</strong> {rsvp.uid}<br />
                      <strong>Email:</strong> {rsvp.email}<br />
                      <strong>Department:</strong> {rsvp.department}<br />
                      <strong>Contact:</strong> {rsvp.contact}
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
