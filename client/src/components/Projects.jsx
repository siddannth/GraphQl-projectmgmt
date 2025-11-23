
import { useQuery } from "@apollo/client"
import { GET_PROJECTS } from "../queries/projectQueries.jsx"
import ProjectCard from "./ProjectCard.jsx"

export default function Projects() {
  const { loading, error, data } = useQuery(GET_PROJECTS)

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error.message}</p>

  return (
    <>
        {data.projects.length > 0 ? (
            <div className="row mt-3">
                {data.projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        ) : (
            <p>No projects found.</p>
        )}
    </>
  )
}
