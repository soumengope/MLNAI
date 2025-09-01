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
                <SimpleReg />
                <MulReg />
                <LogReg />
                <DesTree />
                <RanFor />
                <Kmean />
            </div>
        </div>
    );
}

export default Models;