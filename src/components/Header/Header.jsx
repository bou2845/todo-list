import { useState} from "react";
import Navbar from "./Navbar.jsx";
import LangSelector from "./LangSelector.jsx";
function Header() {
    return (
        <header>
            <div className="navbar-brand"><h1>Todo List</h1></div>
            <Navbar />
            <LangSelector />
        </header>
    );
}

export default Header;