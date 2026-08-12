import React, { useState } from "react";
import './style.css';

const Reports = () => {
  const [filter, setFilter] = useState("This Month");

  const reports = [
    {
      id: 1,
      category: "Technical",
      total: 120,
      resolved: 95,
      pending: 25,
    },
    {
      id: 2,
      category: "Account",
      total: 80,
      resolved: 72,
      pending: 8,
    },
    {
      id: 3,
      category: "Payment",
      total: 65,
      resolved: 50,
      pending: 15,
    },
    {
      id: 4,
      category: "Other",
      total: 50,
      resolved: 41,
      pending: 9,
    },
  ];

  const downloadReport = () => {
    const csvData = [
      ["Category", "Total", "Resolved", "Pending"],
      ...reports.map((item) => [
        item.category,
        item.total,
        item.resolved,
        item.pending,
      ]),
    ];

    const csv = csvData.map((row) => row.join(",")).join("\n");

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "admin-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className="main-container reports-page">

      <div className="reports-header">
        <div>
          <h2>Reports</h2>
          <p>View and analyze your dashboard reports.</p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>This Week</option>
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Year</option>
        </select>
      </div>

      {/* Report Cards */}
      <div className="report-cards">

        <div className="report-card">
          <h4>Total Users</h4>
          <h2>1,250</h2>
          <p>+12% from last month</p>
        </div>

        <div className="report-card">
          <h4>Active Users</h4>
          <h2>980</h2>
          <p>+8% from last month</p>
        </div>

        <div className="report-card">
          <h4>Total Complaints</h4>
          <h2>315</h2>
          <p>+5% from last month</p>
        </div>

        <div className="report-card">
          <h4>Resolved</h4>
          <h2>258</h2>
          <p>82% resolution rate</p>
        </div>

      </div>

      {/* Table */}
      <div className="report-table-container">

        <div className="table-header">
          <h3>Category Report</h3>

          <button onClick={downloadReport}>
            📥 Download Report
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Total</th>
              <th>Resolved</th>
              <th>Pending</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((item) => (
              <tr key={item.id}>
                <td>{item.category}</td>
                <td>{item.total}</td>
                <td>{item.resolved}</td>
                <td>{item.pending}</td>
                <td>
                  <span
                    className={
                      item.pending <= 10
                        ? "status good"
                        : "status pending"
                    }
                  >
                    {item.pending <= 10 ? "Good" : "Attention"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </main>
  );
};

export default Reports;