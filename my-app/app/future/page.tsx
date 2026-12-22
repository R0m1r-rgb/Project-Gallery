import "../globals.css";
import Link from "next/link"

export default function FutureProjects() {
  const projects = ["ACCA Syllabus Tracker", "To-do list Manager", "Spreadsheet AI Chatbot","EarnYourFeed"]
  return (
    <div className="future-page">
         <nav className="nav">
<Link href="/">Home</Link>
<Link href="/projects">Projects</Link>
<Link href="/future">Future Projects</Link>
      </nav>
      <h1 className="future-title">Upcoming Projects</h1>
      <div className="future-content">
      <ul className="future-list">
        {projects.map((project) => ( <li key={project}>{project}</li>))}
      </ul>
      </div>
    </div>
    
  )
}