import React, { useState } from "react";
import "./style.css";

const Customers = () => {
  const [search, setSearch] = useState("");

  const customers = [
    { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", phone: "9876543210", status: "Active" },
    { id: 2, name: "Priya Singh", email: "priya@gmail.com", phone: "9876543211", status: "Active" },
    { id: 3, name: "Aman Verma", email: "aman@gmail.com", phone: "7456389546", status: "Inactive" },
    { id: 4, name: "Neha Patel", email: "neha@gmail.com", phone: "9876543213", status: "Active" },
    { id: 5, name: "Amit Gupta", email: "Amit@gmail.com", phone: "6789873213", status: "Inactive" },
    { id: 6, name: "Shreya Singh", email: "Shreya@gmail.com", phone: "9876544789", status: "Active" },
    { id: 7, name: "Pooja Chopra", email: "Pooja@gmail.com", phone: "9789543213", status: "Inactive" },
    { id: 8, name: "kajal Chaturwedi", email: "Kajal@gmail.com", phone: "9354658973", status: "Active" },
    { id: 9, name: "Vidya Mishra", email: "Vidya@gmail.com", phone: "7489352693", status: "Active" },
    { id: 10, name: "Geeta Patel", email: "Geeta@gmail.com", phone: "9876543213", status: "Inactive" },
   ];

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="main-container customers-page">

      <div className="customers-header">
        <div>
          <h2>Customers</h2>
          <p>Manage your customers.</p>
        </div>

        <button className="add-btn">+ Add Customer</button>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Search customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="customer-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>
                  <span
                    className={
                      customer.status === "Active"
                        ? "status active"
                        : "status inactive"
                    }
                  >
                    {customer.status}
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

export default Customers;