import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/Studentlist.css";
import { useNavigate } from "react-router-dom";

function StudentList() {

    const navigate = useNavigate();

    const students = [

        {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            phone: "9876543210",
            course: "Computer Science",
            address: "Delhi"
        },

        {
            id: 2,
            name: "Priya Verma",
            email: "priya@gmail.com",
            phone: "9876543211",
            course: "Mechanical",
            address: "Noida"
        },

        {
            id: 3,
            name: "Aman Singh",
            email: "aman@gmail.com",
            phone: "9876543212",
            course: "Electrical",
            address: "Jaipur"
        }

    ];

    return (

        <div className="student-page">

            <Sidebar />

            <div className="student-main">

                <Navbar />

                <div className="student-content">

                    <div className="student-header">

                        <h2>Student List</h2>

                        <button onClick={() => navigate("/add-student")}>
                            + Add Student
                        </button>

                    </div>

                    <input
                        className="search"
                        placeholder="Search Student..."
                    />

                    <table>

                        <thead>

                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Course</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                students.map((item) => (

                                    <tr key={item.id}>

                                        <td>{item.name}</td>

                                        <td>{item.email}</td>

                                        <td>{item.phone}</td>

                                        <td>{item.course}</td>

                                        <td>{item.address}</td>

                                        <td>

                                            <button
                                                className="edit"
                                                onClick={() => navigate(`/edit-student/`)}
                                            >
                                                Edit
                                            </button>

                                            <button className="delete">
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    )

}

export default StudentList;