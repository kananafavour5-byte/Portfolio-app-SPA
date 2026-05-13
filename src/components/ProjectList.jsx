import ProjectCard from "./ProjectCard"

const ProjectList = ({ projects, search, onDelete }) => {

  const filteredProjects = projects.filter((project) =>
    (project.title || "")
      .toLowerCase()
      .includes((search || "").toLowerCase())
  )

  return (
    <div>
      <h2 className="projects-title">Projects</h2>

      <div className="project-grid">
        {filteredProjects.length === 0 ? (
          <p>No projects yet</p>
        ) : (
          filteredProjects.map((project) => (
            <div key={project.id}>
              <ProjectCard project={project} />

              <button onClick={() => onDelete(project.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ProjectList