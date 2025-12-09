import { useState, useEffect} from "react";
import './App.css'

function ChangeMode() {
    const [theme, setTheme] = useState("auto")
    useEffect(()=> {
        const savedTheme = localStorage.getItem("theme") || "light"
        setTheme(savedTheme)
        document.documentElement.dataset.theme = savedTheme

    })

    const toggleTheme = ()=>{
        const newTheme = theme == "light" ? "dark" : "light"
        setTheme(newTheme)
        document.documentElement.dataset.theme = newTheme
        localStorage.setItem("theme", newTheme)
    }

    return (
        <>
            <button onClick={toggleTheme}>
                {theme == "light" ? "modesombre" : "modelight"}
            </button>
        </>
    )
}



export default ChangeMode