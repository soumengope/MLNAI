import { Link } from "react-router-dom";
import './compModel.css';
function Kmean() {
    return (
        <div className='model_comp'>
            <div className='model_img'><img src='kMeans.png' /></div>
            <h2>K Means Cluster</h2>
            <p>Groups similar data points into clusters.</p>
            <div className='explore_model'>
                <p>Explore Models</p>
                <Link to='/kMeans'><img src='/next.png' alt='next button image' /></Link>
            </div>
        </div>
    );
}

export default Kmean;