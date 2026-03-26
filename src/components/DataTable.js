import { useState } from "react";

const DataTable = ({ data, type }) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 2;

  const filtered = data.filter((item) =>
    (item.name || item.title).toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  return (
    <div>
      <input
        className="form-control mb-2"
        placeholder={`Search ${type}`}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name/Title</th>
            <th>Info</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((item) => (
            <tr key={item.id}>
              <td>{item.name || item.title}</td>
              <td>{item.email || item.students}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>
      <button
        onClick={() => setPage(page + 1)}
        disabled={start + perPage >= filtered.length}
      >
        Next
      </button>
    </div>
  );
};

export default DataTable;
