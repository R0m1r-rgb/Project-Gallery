import "./globals.css"
import Link from "next/link"
export default function Home() {
 const message = "Welcome to my project gallery"
  return (
    <div className="box">
     <nav className="nav">
<Link href="/">Home</Link>
<Link href="/projects">Projects</Link>
<Link href="/future">Future Projects</Link>
      </nav>
<h1 style={{ textAlign: "center", 
  fontSize: "120px", 
  fontFamily: "Lovelace", 
  color: "#edfa69"}}>{message.toUpperCase()}</h1>
        <Link className="button" href="/projects">
          Start
        </Link>
   </div>
  )  
}
