import users from "../data/users";
import DataTable from "../components/DataTable";

const Users = () => {
  return (
    <div>
      <h2>Users</h2>
      <DataTable data={users} type="users" />
    </div>
  );
};

export default Users;
