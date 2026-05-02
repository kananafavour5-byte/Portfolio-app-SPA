const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <h3>{project?.title || "No title"}</h3>
      <p>{project?.description || "No description"}</p>
    </div>
  )
}

export default ProjectCard