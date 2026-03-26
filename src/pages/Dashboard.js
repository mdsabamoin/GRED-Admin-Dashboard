import StatsCard from "../components/StatsCard";
import ChartBox from "../components/ChartBox";
import users from "../data/users";

const Dashboard = () => {
  return (
    <div>
      <h2>Dashboard</h2>

      <div className="stats">
        <StatsCard title="Users" value="1200" />
        <StatsCard title="Courses" value="80" />
        <StatsCard title="Enrollments" value="3000" />
        <StatsCard title="Completion Rate" value="75%" />
      </div>

      <ChartBox />

      <h4 className="mt-4">Recent Users</h4>
      <ul>
        {users.slice(0, 3).map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
