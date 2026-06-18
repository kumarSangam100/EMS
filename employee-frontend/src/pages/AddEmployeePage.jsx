import { useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeService from "../services/EmployeeService";

function AddEmployeePage() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await EmployeeService.create(data);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Add New Employee</h2>
      <div className="row">
          <div className="col-lg-8">
              <EmployeeForm onSubmit={handleSubmit} />
          </div>
      </div>
    </div>
  );
}
export default AddEmployeePage;