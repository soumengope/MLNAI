import './homepage.css';
import { Link } from 'react-router-dom';
import SimpleReg from '../Components/SimpleReg';
import LogReg from '../Components/LogReg';
import DesTree from '../Components/DesTree';
function Homepage() {
    return (
        <div className='homepage_main'>

           <section className='home_heroSection'>
            <div className='heroSection_left'>
                <img src='/ai_brain.png' alt='ai brain image'/>
            </div>
            <div className='heroSection_right'>
                 <h1>Explore Machine Learning in Action</h1>
                <p>From Linear Regression to Transfer Learning – See how ML models work, interactively and visually.</p>
                <div className='explore_next'>
                    <p>Explore Models</p>
                    <Link to='/models'><img src='/next.png' alt='next button image' /></Link>
                </div>
            </div>
           </section>

            <section className='featured_models'>
                <h1>Featured Models Preview</h1>
                <div className='fModel_lists'>
                    <SimpleReg />
                    <LogReg />
                    <DesTree />
                </div>
                <div className='explore_next fModel_next'>
                    <p>Check More Models</p>
                    <Link to='/models'><img src='/next.png' alt='next button image' /></Link>
                </div>
            </section>

            <section className='workSection_main'>
                <h1>How it works?</h1>
                <p>Simple flow. Instant results. Trained with Node.js, running with TensorFlow.js in your browser.</p>
                <div className='works_section'>
                     <div className='works_cards one'>
                        <h2>1.Choose a Model</h2>
                        <p>Pick from my pre-trained models: Linear/Logistic Regression, Random Forest, Transfer Learning, and more.</p>
                    </div>
                     <div className='works_cards two'>
                        <h2>2.Provide Input</h2>
                        <p>Paste sample text or pick from predefined options, Select from the provided sample images</p>
                    </div>
                     <div className='works_cards three'>
                        <h2>3.Prediction and Results</h2>
                        <p>The model processes your input and generates results.see the predicted result instantly</p>
                    </div>
                     <div className='works_cards four'>
                        <h2>4.Use It Yourself</h2>
                        <p>Download the pre-trained model files and plug them into your own website or project.</p>
                    </div>
                </div>
            </section>

            <section className='aboutThis_main'>
                <h1>About This App</h1>
                <p>This app showcases my expertise in Machine Learning and Full-Stack Development. 
                    All models featured here are trained and built by me using TensorFlow.js and Node.js.</p>
                <p>It’s not a client-focused product yet, but a demonstration of how I can integrate AI models into real-world web applications.</p>
                <p>My goal is to highlight my skills in model building, system design, and web development to prepare for roles in Full-Stack or Web Development.</p>
                <div className='explore_next portfolio'>
                    <p>My Portfolio</p>
                    <Link to='https://soumengop.vercel.app'><img src='/next.png' alt='next button image' /></Link>
                </div>
            </section>

        </div>
    );
}

export default Homepage;