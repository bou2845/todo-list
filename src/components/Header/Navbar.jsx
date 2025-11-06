import { useState} from "react";
import { Trans, t } from "@lingui/macro";

function Navbar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };
    return (
        <nav className="navbar-links">
                <div className="navItem"><a><i class="fa-solid fa-house"></i> <Trans>Accueil</Trans></a></div>
                <div className="navItem dropdown-container">
                
                <button type="button" className="nav-button-link" onBlur={toggleDropdown} onClick={toggleDropdown} >
                    <Trans>Tâches</Trans>
                    <i className="fa-solid fa-chevron-down arrow-icon"></i>
                </button>

                {isDropdownOpen && (
                    <ul className="dropdown-menu">
                        <li>
                            <a href="/tasks/all"><Trans>Toutes</Trans></a>
                        </li>
                        <li>
                            <a href="/tasks/open"><Trans>Non archivées</Trans></a>
                        </li>
                        <li>
                            <hr className="dropdown-divider" />
                        </li>
                        <li>
                            <a href="/tasks/archives"><Trans>Archivées</Trans></a>
                        </li>
                    </ul>
                )}
            </div>
        </nav>
    );
}

export default Navbar;