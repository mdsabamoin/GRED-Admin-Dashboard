import courses from "../data/courses";
import DataTable from "../components/DataTable";

const Courses = () => {
  return (
    <div>
      <h2>Courses</h2>
      <DataTable data={courses} type="courses" />
    </div>
  );
};

export default Courses;
