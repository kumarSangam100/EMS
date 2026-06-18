import { useEffect, useState } from "react";
import DepartmentService from "../services/DepartmentService";
import { toast } from "react-toastify";
import { Pencil, Trash2, PlusCircle, Check, X } from "lucide-react";

function DepartmentList() {
  const [departments, setDepartments] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deptName, setDeptName] = useState("");
  const [deptMail, setDeptMail] = useState("");

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
        const res = await DepartmentService.getAll();
        setDepartments(res.data);
    } catch (err) {
        toast.error("Failed to load departments");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this department? This might fail if there are employees linked to it.")) {
      try {
          await DepartmentService.delete(id);
          toast.success("Department deleted successfully");
          loadDepartments();
      } catch (err) {
          toast.error("Failed to delete department");
      }
    }
  };

  const saveDepartment = async (id = null) => {
      if (!deptName || !deptMail) {
          toast.error("Name and Email are required");
          return;
      }
      try {
          if (id) {
              await DepartmentService.update(id, { name: deptName, mail: deptMail });
              toast.success("Department updated");
          } else {
              await DepartmentService.create({ name: deptName, mail: deptMail });
              toast.success("Department added");
          }
          setEditingId(null);
          setIsAdding(false);
          setDeptName("");
          setDeptMail("");
          loadDepartments();
      } catch(e) {
          toast.error("Failed to save department");
      }
  };

  return (
    <div className="card shadow-sm mt-3">
        <div className="card-header bg-white d-flex justify-content-between align-items-center p-3">
            <h4 className="mb-0">Department Directory</h4>
            <button className="btn btn-primary text-nowrap d-flex align-items-center gap-2" onClick={() => { setIsAdding(true); setDeptName(""); setDeptMail(""); }}>
                <PlusCircle size={18} /> Add Department
            </button>
        </div>
        <div className="card-body p-0">
            <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th><th>Department Name</th><th>Email</th><th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isAdding && (
                        <tr>
                            <td>-</td>
                            <td>
                                <input type="text" className="form-control" autoFocus value={deptName} onChange={e => setDeptName(e.target.value)} placeholder="Department Name" />
                            </td>
                            <td>
                                <input type="email" className="form-control" value={deptMail} onChange={e => setDeptMail(e.target.value)} placeholder="Email" />
                            </td>
                            <td className="text-end">
                                <button className="btn btn-sm btn-success me-2" onClick={() => saveDepartment()}><Check size={16} /></button>
                                <button className="btn btn-sm btn-secondary" onClick={() => setIsAdding(false)}><X size={16} /></button>
                            </td>
                        </tr>
                    )}
                    {departments.length === 0 && !isAdding && (
                        <tr><td colSpan="4" className="text-center p-4">No departments found.</td></tr>
                    )}
                    {departments.map((dept) => (
                      <tr key={dept.id}>
                        <td>{dept.id}</td>
                        <td>
                            {editingId === dept.id ? (
                                <input type="text" className="form-control" autoFocus value={deptName} onChange={e => setDeptName(e.target.value)} />
                            ) : (
                                dept.name
                            )}
                        </td>
                        <td>
                            {editingId === dept.id ? (
                                <input type="email" className="form-control" value={deptMail} onChange={e => setDeptMail(e.target.value)} />
                            ) : (
                                dept.mail
                            )}
                        </td>
                        <td className="text-end">
                            {editingId === dept.id ? (
                                <>
                                    <button className="btn btn-sm btn-success me-2" onClick={() => saveDepartment(dept.id)}><Check size={16} /></button>
                                    <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}><X size={16} /></button>
                                </>
                            ) : (
                                <>
                                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => { setEditingId(dept.id); setDeptName(dept.name); setDeptMail(dept.mail); }} title="Edit">
                                      <Pencil size={16} />
                                  </button>
                                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(dept.id)} title="Delete">
                                      <Trash2 size={16} />
                                  </button>
                                </>
                            )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </div>
        </div>
    </div>
  );
}

export default DepartmentList;
