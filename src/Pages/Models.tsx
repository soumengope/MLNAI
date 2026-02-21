import './models.css';
import SimpleReg from "../Components/SimpleReg";
import MulReg from "../Components/MulReg";
import LogReg from "../Components/LogReg";
import DesTree from "../Components/DesTree";
import RanFor from "../Components/RanFor";
import Kmean from "../Components/Kmean";
function Models() {
    return (
        <div className="models_main">
            <h1>Let's explore every Model</h1>
            <div className="model_lists">
                <div className='slr'><SimpleReg /></div>
                <div className='mlr'><MulReg /></div>
                <div className='lr'><LogReg /></div>
                <div className='dt'><DesTree /></div>
                <div className='rf'><RanFor /></div>
                <div className='km'><Kmean /></div>
            </div>
        </div>
    );
}

export default Models;