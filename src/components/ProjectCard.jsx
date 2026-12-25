
function ProjectCard({ title, description, status, team }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <p>
        <strong>Status:</strong> {status}
      </p>
      <p>
        <strong>Team:</strong> {team}
      </p>
    </div>
  );
}

export default ProjectCard;
