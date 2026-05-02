import ProjectCard from "./ProjectCard"

const ProjectList = ({ projects, search }) => {
const filteredProjects = projects.filter((project) =>
  (project.title || "").toLowerCase().includes((search || "").toLowerCase())
)

  return (
    <div>
      <h2 className="projects-title">Projects</h2>

    <div className="project-grid">
      {filteredProjects.length === 0 ? (
        <p>No projects yet</p>
      ) : (
        filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      )}
    </div>
    </div>
  )
}

export default ProjectList