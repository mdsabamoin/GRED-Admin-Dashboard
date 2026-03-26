import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h4>GRED Admin</h4>
      <Link to="/">Dashboard</Link>
      <Link to="/users">Users</Link>
      <Link to="/courses">Courses</Link>
    </div>
  );
};

export default Sidebar;
