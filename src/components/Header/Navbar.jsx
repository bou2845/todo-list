import { useState } from "react";
import { Trans } from "@lingui/macro";
import { Link, useLocation } from "react-router-dom"; // Importer Link et useLocation

function Navbar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const location = useLocation(); // Hook pour savoir quelle page est active

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // Fonction pour fermer le dropdown lors d'un clic sur un lien
    const handleLinkClick = () => {
        setIsDropdownOpen(false);
    };

    // Mapping pour la classe active
    const getLinkClass = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar-links">
                <div className="navItem">
                    {/* Utiliser Link pour la navigation interne */}
                    <Link to="/tasks/open" onClick={handleLinkClick} className={getLinkClass('/tasks/open')}>
                        <i className="fa-solid fa-house"></i> <Trans>Accueil</Trans>
                    </Link>
                </div>
                <div className="navItem dropdown-container">
                
                <button type="button" className="nav-button-link"  onClick={toggleDropdown} >
                    <Trans>Tâches</Trans>
                    <i className="fa-solid fa-chevron-down arrow-icon"></i>
                </button>

                {isDropdownOpen && (
                    <ul className="dropdown-menu">
                        {/* <li>
                            <Link to="/tasks/all" onClick={handleLinkClick} className={getLinkClass('/tasks/all')}>
                                <Trans>Toutes</Trans>
                            </Link>
                        </li> */}
                        <li >
                            <Link to="/tasks/open" className={getLinkClass('/tasks/open')}>
                                <Trans>Non archivées</Trans>
                            </Link>
                        </li>
                        <li>
                            <hr className="dropdown-divider" />
                        </li>
                        <li >
                            <Link to="/tasks/archives" className={getLinkClass('/tasks/archives')}>
                                <Trans>Archivées</Trans>
                            </Link>
                        </li>
                    </ul>
                )}
            </div>
        </nav>
    );
}

export default Navbar;