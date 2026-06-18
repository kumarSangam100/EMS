import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeService from "../services/EmployeeService";

function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    EmployeeService.getById(id).then((res) => setEmployee(res.data));
  }, [id]);

  const handleSubmit = async (data) => {
    await EmployeeService.update(id, data);
    navigate("/");
  };

  if (!employee) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Edit Employee</h2>
      <div className="row">
          <div className="col-lg-8">
              <EmployeeForm initialData={employee} onSubmit={handleSubmit} />
          </div>
      </div>
    </div>
  );
}
export default EditEmployeePage;
