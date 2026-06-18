import { useState, useEffect } from "react";
import DepartmentService from "../services/DepartmentService";
import { toast } from "react-toastify";

function EmployeeForm({ initialData = {}, onSubmit }) {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    jobTitle: "", salary: "", department: null, ...initialData,
  });
  const [departments, setDepartments] = useState([]);
  const [newDeptName, setNewDeptName] = useState("");
  const [newDeptMail, setNewDeptMail] = useState("");
  const [showAddDept, setShowAddDept] = useState(false);

  useEffect(() => {
      loadDepartments();
  }, []);

  const loadDepartments = async () => {
      try {
          const res = await DepartmentService.getAll();
          setDepartments(res.data);
      } catch(e) { console.error(e); }
  };

  const handleAddDepartment = async () => {
      if (!newDeptName || !newDeptMail) {
          toast.error("Department Name and Email are required");
          return;
      }
      try {
          const res = await DepartmentService.create({ name: newDeptName, mail: newDeptMail });
          setDepartments([...departments, res.data]);
          setForm({ ...form, department: res.data });
          setNewDeptName("");
          setNewDeptMail("");
          setShowAddDept(false);
          toast.success("Department added!");
      } catch (e) {
          toast.error("Failed to add department");
      }
  };

  const handleChange = (e) => {
    if (e.target.name === "departmentId") {
        const dept = departments.find(d => d.id === parseInt(e.target.value));
        setForm({ ...form, department: dept || null });
    } else {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="card shadow-sm">
        <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">First Name</label>
                        <input className="form-control" name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Last Name</label>
                        <input className="form-control" name="lastName"  placeholder="Last Name"  value={form.lastName}  onChange={handleChange} required />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input className="form-control" name="email" placeholder="Email" value={form.email} onChange={handleChange} required type="email" />
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Job Title</label>
                        <input className="form-control" name="jobTitle"  placeholder="Job Title"  value={form.jobTitle || ''}  onChange={handleChange} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Salary</label>
                        <input className="form-control" name="salary"    placeholder="Salary"     value={form.salary || ''}    onChange={handleChange} type="number" />
                    </div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Department</label>
                    <div className="d-flex gap-2">
                        <select className="form-select" name="departmentId" value={form.department?.id || ""} onChange={handleChange}>
                            <option value="">-- Select Department --</option>
                            {departments.map(dept => (
                                <option key={dept.id} value={dept.id}>{dept.name}</option>
                            ))}
                        </select>
                        <button type="button" className="btn btn-outline-secondary text-nowrap" onClick={() => setShowAddDept(!showAddDept)}>+ New Dept</button>
                    </div>
                    {showAddDept && (
                        <div className="input-group mt-2">
                            <input type="text" className="form-control" placeholder="Dept Name" value={newDeptName} onChange={e => setNewDeptName(e.target.value)} />
                            <input type="email" className="form-control" placeholder="Dept Email" value={newDeptMail} onChange={e => setNewDeptMail(e.target.value)} />
                            <button type="button" className="btn btn-success" onClick={handleAddDepartment}>Add</button>
                        </div>
                    )}
                </div>
                <div className="d-flex justify-content-end gap-2 mt-3">
                    <button type="submit" className="btn btn-primary">Save Employee</button>
                </div>
            </form>
        </div>
    </div>
  );
}

export default EmployeeForm;