import { useState } from "react"
import SearchBar from "./components/SearchBar"
import ProjectList from "./components/ProjectList"
import ProjectForm from "./components/ProjectForm"
import "./App.css"


function App() {
  const [projects, setProjects] = useState([
    { id: 1,
      title: "Personal Portfolio",
      description: "A personal portfolio website to showcase my projects and skills.",
      technologies: ["HTML", "CSS", "JavaScript"],
    },

    { id: 2,
      title: "Wordly SPA",
      description: "A single-page application that provides word definitions and translations.",
      technologies: ["HTML", "CSS", "JavaScript"],
    },

    { id: 3,
      title: "Weather App",
      description: "A weather application that displays current weather conditions and forecasts.",
      technologies: ["HTML", "CSS", "JavaScript"],
    },
  ])
  const [search, setSearch] = useState("")

  function handleDelete(id) {
    const updatedProjects = projects.filter
    ((project) => project.id !== id)

    setProjects(updatedProjects)
  }

  return (
    <div className="container">

      <header className="hero">
        <h1>Portfolio App</h1>
      </header>

      <SearchBar search={search} setSearch={setSearch} />

      <ProjectForm setProjects={setProjects} />

      <ProjectList projects={projects} search={search} onDelete={handleDelete} />

    </div>
  )
}

export default App