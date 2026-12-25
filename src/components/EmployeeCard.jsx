
function EmployeeCard({ name, role, department, email }) {
  return (
    <div className="employee-card">
      <div className="avatar">
        {name.charAt(0)}
      </div>

      <h3>{name}</h3>
      <p className="role">{role}</p>
      <p>Department: {department}</p>
      <p>Email: {email}</p>
    </div>
  );
}

export default EmployeeCard;
