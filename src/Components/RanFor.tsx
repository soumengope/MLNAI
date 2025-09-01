import { Link } from "react-router-dom";
import './compModel.css';
function RanFor() {
    return (
        <div className='model_comp'>
            <div className='model_img'><img src='random_forest.png' /></div>
            <h2>Random Forest</h2>
            <p>A powerful ensemble method for accurate predictions using decision trees.</p>
            <div className='explore_model'>
                <p>Try Now</p>
                <Link to='/rForest'><img src='/next.png' alt='next button image' /></Link>
            </div>
        </div>
    );
}

export default RanFor;