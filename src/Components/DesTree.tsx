import { Link } from "react-router-dom";
import './compModel.css';
function DesTree() {
    return (
        <div className='model_comp'>
            <div className='model_img'><img src='decision_tree.png' /></div>
            <h2>Decesion Tree</h2>
            <p>A tree-like model that splits data based on conditions to make predictions.</p>
            <div className='explore_model'>
                <p>Try Now</p>
                <Link to='/dTree'><img src='/next.png' alt='next button image' /></Link>
            </div>
        </div>
    );
}

export default DesTree;