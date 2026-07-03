import React, { useState } from "react";
import "../styles/StudentForm.css";

function EditStudent() {

    const [student, setStudent] = useState({
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        phone: "9876543210",
        course: "BCA",
        address: "Delhi"
    });

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Student Updated Successfully");
    };

    return (

        <div className="form-container">

            <div className="form-box">

                <h2>Edit Student</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        value={student.name}
                        onChange={handleChange}
                        placeholder="Enter Name"
                    />

                    <input
                        type="email"
                        name="email"
                        value={student.email}
                        onChange={handleChange}
                        placeholder="Enter Email"
                    />

                    <input
                        type="text"
                        name="phone"
                        value={student.phone}
                        onChange={handleChange}
                        placeholder="Enter Phone"
                    />

                    <select
                        name="course"
                        value={student.course}
                        onChange={handleChange}
                    >
                        <option>BCA</option>
                        <option>MCA</option>
                        <option>B.Tech</option>
                        <option>MBA</option>
                    </select>

                    <textarea
                        name="address"
                        value={student.address}
                        onChange={handleChange}
                        placeholder="Enter Address"
                    ></textarea>

                    <button type="submit">
                        Update Student
                    </button>

                </form>

            </div>

        </div>

    );
}

export default EditStudent;