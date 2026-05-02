import { useState } from "react"
import SearchBar from "./components/SearchBar"
import ProjectList from "./components/ProjectList"
import ProjectForm from "./components/ProjectForm"
import "./App.css"


function App() {
  const [projects, setProjects] = useState([])
  const [search, setSearch] = useState("")


  return (
    <div className="container">

      <header className="hero">
        <h1>Portfolio App</h1>
      </header>

      <SearchBar search={search} setSearch={setSearch} />

      <ProjectForm setProjects={setProjects} />

      <ProjectList projects={projects} search={search} />

    </div>
  )
}

export default App