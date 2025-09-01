import { Link } from "react-router-dom";
import './compModel.css';
function MulReg() {
    return (
        <div className='model_comp'>
            <div className='model_img'><img src='multipleLinear_regression.png' /></div>
            <h2>Multiple Linear Regression</h2>
            <p>Predicts outcomes based on two or more input variables.</p>
            <div className='explore_model'>
                <p>Try Now</p>
                <Link to='/mlr'><img src='/next.png' alt='next button image' /></Link>
            </div>
        </div>
    );
}

export default MulReg;