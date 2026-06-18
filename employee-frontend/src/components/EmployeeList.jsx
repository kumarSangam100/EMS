import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";
import { toast } from "react-toastify";
import { Pencil, Trash2, PlusCircle } from "lucide-react";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, [page, keyword]);

  const loadEmployees = async () => {
    try {
        const res = await EmployeeService.search(page, 10, keyword);
        setEmployees(res.data.content);
        setTotalPages(res.data.totalPages);
    } catch (err) {
        toast.error("Failed to load employees");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this employee?")) {
      try {
          await EmployeeService.delete(id);
          toast.success("Employee deleted successfully");
          loadEmployees();
      } catch (err) {
          toast.error("Failed to delete employee");
      }
    }
  };

  return (
    <div className="card shadow-sm mt-3">
        <div className="card-header bg-white d-flex justify-content-between align-items-center p-3">
            <h4 className="mb-0">Employee Directory</h4>
            <div className="d-flex gap-2">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search name or email..." 
                    value={keyword}
                    onChange={(e) => { setKeyword(e.target.value); setPage(0); }}
                />
                <button className="btn btn-primary text-nowrap d-flex align-items-center gap-2" onClick={() => navigate('/add')}>
                    <PlusCircle size={18} /> Add Employee
                </button>
            </div>
        </div>
        <div className="card-body p-0">
            <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th><th>First Name</th><th>Last Name</th>
                      <th>Email</th><th>Job Title</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.length === 0 && (
                        <tr><td colSpan="6" className="text-center p-4">No employees found.</td></tr>
                    )}
                    {employees.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.firstName}</td>
                        <td>{emp.lastName}</td>
                        <td>{emp.email}</td>
                        <td>{emp.jobTitle}</td>
                        <td>
                          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => navigate(`/edit/${emp.id}`)} title="Edit">
                              <Pencil size={16} />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(emp.id)} title="Delete">
                              <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </div>
        </div>
        {totalPages > 1 && (
            <div className="card-footer bg-white d-flex justify-content-between align-items-center">
                <span className="text-muted">Page {page + 1} of {totalPages}</span>
                <div className="btn-group">
                    <button className="btn btn-outline-secondary btn-sm" disabled={page === 0} onClick={() => setPage(p => p - 1)}>Previous</button>
                    <button className="btn btn-outline-secondary btn-sm" disabled={page === totalPages - 1} onClick={() => setPage(p => p + 1)}>Next</button>
                </div>
            </div>
        )}
    </div>
  );
}

export default EmployeeList;