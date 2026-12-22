'use client'
import "../globals.css";
import { useState } from "react";
import Link from "next/link"
const items = [
  {id: 1,image: "/project1.jpg", name: "Dancing Breakoff", description: "This was my first coding project. It was made in scratch and I had a lot of fun making it. I have tried scratch in school but never finished a project until i made this game."},
  {id: 2,image: "/project2.jpg", name: "Health Guardian", description: "This was my cs50x final project. It was made using Html, CSS, and JavaScript. This project also helped me gain second place in my school's science and maths fair."},
  {id: 3,image: "/project3.jpg", name: "Project Gallery", description: "This project was made using Next.JS and React. It was made to present my projects and show the progress I have made in coding and web development."}]
 
  
export default function Projects() {
   const [button, setButton] = useState('')
    const [button1, setButton1] = useState('')
     const [button2, setButton2] = useState('')
  const listItems = items.map((item) => (
    <li key={item.id} className="project-card">
      <img className="projects-image" src={item.image} alt={item.name} />
      <h2 className="projects-title">{item.name}</h2>
      <p className="projects-description">{item.description}</p>
      
    </li>
  ));
 
  return (
    <div>
         <nav className="nav">
<Link href="/">Home</Link>
<Link href="/projects">Projects</Link>
<Link href="/future">Future Projects</Link>
      </nav>
      <h1 className="projects-heading">My Projects</h1>
      <ul className="projects-list">{listItems}</ul>
       <div className="projects-star-controls">
        <div className="projects-star-group">
      <button id="start-button" className="projects-star-button" onClick={() =>setButton((prev) => (Array.from(prev).length < 5 ? prev + '⭐' : prev))} >Add Star</button>
      <p className="projects-star-count">{button}</p>
      </div>
      <div className="projects-star-group">
       <button id="start-button" className="projects-star-button" onClick={() => setButton1((prev) => (Array.from(prev).length < 5 ? prev + '⭐' : prev))} >Add Star</button>
       <p className="projects-star-count">{button1}</p>
       </div>
       <div className="projects-star-group">
       <button id="start-button" className="projects-star-button" onClick={() => setButton2((prev) => (Array.from(prev).length < 5 ? prev + '⭐' : prev))} >Add Star</button>
       <p className="projects-star-count">{button2}</p>
      </div>
    </div>
    </div>

  )
}