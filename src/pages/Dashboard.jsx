import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {
    const navigate = useNavigate();

    const students = [
        {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            phone: "9876543210",
            course: "Computer Science",
            status: "Active",
            address: "Delhi",
        },
        {
            id: 2,
            name: "Priya Verma",
            email: "priya@gmail.com",
            phone: "9876543211",
            course: "Mechanical",
            status: "Inactive",
            address: "Noida",
        },
        {
            id: 3,
            name: "Aman Singh",
            email: "aman@gmail.com",
            phone: "9876543212",
            course: "Electrical",
            status: "Active",
            address: "Gurgaon",
        },
        {
            id: 4,
            name: "Neha Gupta",
            email: "neha@gmail.com",
            phone: "9876543213",
            course: "Computer Science",
            status: "Active",
            address: "Jaipur",
        },
    ];

    return (
        <div className="dashboard">
            <Sidebar />

            <div className="dashboard-main">

                <Navbar />

                <div className="dashboard-content">



                    {/* Stats */}

                    <div className="stats-container">

                        <div className="card blue">
                            <h3>Total Students</h3>
                            <h2>{students.length}</h2>
                        </div>

                        <div className="card green">
                            <h3>Computer Science</h3>
                            <h2>
                                {
                                    students.filter(student => student.course === "Computer Science").length
                                }
                            </h2>
                        </div>

                        <div className="card orange">
                            <h3>Mechanical</h3>
                            <h2>
                                {
                                    students.filter(student => student.course === "Mechanical").length
                                }
                            </h2>
                        </div>

                        <div className="card purple">
                            <h3>Electrical</h3>
                            <h2>
                                {
                                    students.filter(student => student.course === "Electrical").length
                                }
                            </h2>
                        </div>

                    </div>

                    {/* Search */}

                    <div className="table-header">

                        <input
                            type="text"
                            placeholder="Search Student..."
                        />

                        <button
                            className="add-btn"
                            onClick={() => navigate("/AddStudent")}
                        >
                            + Add Student
                        </button>

                    </div>

                    {/* Table */}

                    <div className="table-container">

                        <table>

                            <thead>

                                <tr>

                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Course</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {students.map((student) => (

                                    <tr key={student.id}>

                                        <td>{student.name}</td>

                                        <td>{student.email}</td>

                                        <td>{student.course}</td>

                                        <td>

                                            <span
                                                className={
                                                    student.status === "Active"
                                                        ? "status active"
                                                        : "status inactive"
                                                }
                                            >
                                                {student.status}
                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                className="edit-btn"
                                                onClick={() =>
                                                    navigate(`/edit-student/${student.id}`)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button className="delete-btn">
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;