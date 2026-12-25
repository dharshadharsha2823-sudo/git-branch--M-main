
import Navbar from "./components/Navbar";
import EmployeeCard from "./components/EmployeeCard";
import ProjectCard from "./components/ProjectCard";
import "./App.css";

function App() {
  const employees = [
    {
      id: 1,
      name: "Arun Kumar",
      role: "Frontend Developer",
      department: "Development",
      email: "arun@gmail.com"
    },
    {
      id: 2,
      name: "Priya",
      role: "Data Analyst",
      department: "Analytics",
      email: "priya@gmail.com"
    },
    {
      id: 3,
      name: "Rahul",
      role: "Backend Developer",
      department: "Development",
      email: "rahul@gmail.com"
    },
    {
      id: 4,
      name: "Divya",
      role: "UI/UX Designer",
      department: "Design",
      email: "divya@gmail.com"
    }
  ];

  const projects = [
    {
      id: 1,
      title: "Employee Management System",
      description: "Manage employee records and information.",
      status: "Completed",
      team: "Development Team"
    },
    {
      id: 2,
      title: "E-Commerce Website",
      description: "Develop an online shopping platform.",
      status: "In Progress",
      team: "Frontend Team"
    },
    {
      id: 3,
      title: "Data Analytics Dashboard",
      description: "Analyze business data and generate reports.",
      status: "Pending",
      team: "Analytics Team"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="container">

        <section id="employees">
          <h2>Our Employees</h2>

          <div className="employee-grid">
            {employees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                name={employee.name}
                role={employee.role}
                department={employee.department}
                email={employee.email}
              />
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Our Projects</h2>

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                status={project.status}
                team={project.team}
              />
            ))}
          </div>
        </section>

      </div>
    </>
  );
}

export default App;
