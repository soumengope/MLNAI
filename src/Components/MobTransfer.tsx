import { Link } from "react-router-dom";
import './compModel.css';
function MobTransfer() {
    return (
        <div className='model_comp'>
            <h2>Transfer Learning with MobileNet</h2>
            <p>Uses a pre-trained model to solve new tasks quickly.</p>
            <div className='explore_model'>
                <p>Try Now</p>
                <Link to='/models'><img src='/next.png' alt='next button image' /></Link>
            </div>
        </div>
    );
}

export default MobTransfer;