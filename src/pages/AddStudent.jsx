
import "../styles/AddStudent.css";

function AddStudent() {

    return (

        <div className="add-page">


            <div className="add-main">


                <div className="add-content">

                    <h2>Add Student</h2>

                    <form>

                        <input
                            type="text"
                            placeholder="Student Name"
                        />

                        <input
                            type="email"
                            placeholder="Email"
                        />

                        <input
                            type="text"
                            placeholder="Course"
                        />

                        <select>

                            <option>Select Status</option>

                            <option>Active</option>

                            <option>Inactive</option>

                        </select>

                        <button>

                            Save Student

                        </button>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default AddStudent;