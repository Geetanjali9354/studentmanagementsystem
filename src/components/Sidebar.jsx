import "../styles/Sidebar.css";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaUserGraduate,
  FaUserPlus,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {

  return (

    <div className="sidebar">

      <h2 className="logo">
        SMS
      </h2>

      <ul>

        <li>
          <Link to="/dashboard">
            <FaHome />
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/students">
            <FaUserGraduate />
            Students
          </Link>
        </li>

        <li>
          <Link to="/AddStudent">
            <FaUserPlus />
            Add Student
          </Link>
        </li>

        <li>
          <Link to="/">
            <FaSignOutAlt />
            Logout
          </Link>
        </li>

      </ul>

    </div>

  );

}

export default Sidebar;