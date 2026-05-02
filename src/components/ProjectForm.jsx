import { useState } from "react"

const ProjectForm = ({ setProjects }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim() || !description.trim()) return

    const newProject = {
      id: Date.now(),
      title,
      description
    }

    setProjects((prev) => [...prev, newProject])

    setTitle("")
    setDescription("")
  }

  return (
    
<div className="project-form">
    <h2>Add Project</h2>

    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Project title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Project description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  </div>
  )
}

export default ProjectForm