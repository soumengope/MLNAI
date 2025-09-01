import { Link } from "react-router-dom";
import './compModel.css';
function LogReg() {
    return (
        <div className='model_comp'>
            <div className='model_img'><img src='logistic_regression.png' /></div>
            <h2>Logistic Regression</h2>
            <p>Predict outcomes like yes/no with probability-based models.</p>
            <div className='explore_model'>
                <p>Try Now</p>
                <Link to='/lr'><img src='/next.png' alt='next button image' /></Link>
            </div>
        </div>
    );
}

export default LogReg;