import { Link } from "react-router-dom";
import './navigation.css';
import { useLocation } from "react-router-dom";

function Navigation() {
    const location = useLocation();
    
    return (
        <div className="navigation_main">
            <div className="nav_logo">
                <img src='./robot.png' alt='robot logo'/>
                <h1>Machine Learning Projects</h1>
            </div>
            <div className="nav_lists">
                <div className={`nav_items ${location.pathname==='/' ? 'active' : ''}`}>
                    <Link to={'/'}>Homepage</Link>
                </div>
                <div className={`nav_items 
                    ${( location.pathname==='/models' || 
                        location.pathname==='/slr' ||
                        location.pathname==='/mlr' ||
                        location.pathname==='/lr')? 'active' : ''}`}>
                    <Link to={'/models'}>Models</Link>
                </div>
                <div className={`nav_items ${location.pathname==='/portfolio' ? 'active' : ''}`}>
                    <Link to={'/portfolio'}>Portfolio</Link>
                </div>
                <div className={`nav_items ${location.pathname==='/about' ? 'active' : ''}`}>
                    <Link to={'/about'}>About</Link>
                </div>
            </div>
        </div>
    );
}

export default Navigation;