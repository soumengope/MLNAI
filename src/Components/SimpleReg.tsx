import { Link } from "react-router-dom";
import './compModel.css';
function SimpleReg() {
    return (
        <div className='model_comp'>
            <div className='model_img'><img src='linear_regression.png' /></div>
            <h2>Simple Linear Regression</h2>
            <p>Learn how a straight line fits data to make predictions.</p>
            <div className='explore_model'>
                <p>Try Now</p>
                <Link to='/slr'><img src='/next.png' alt='next button image' /></Link>
            </div>
        </div>
    );
}

export default SimpleReg;