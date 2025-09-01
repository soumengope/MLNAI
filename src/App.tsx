import './App.css'
import { Routes, Route } from 'react-router-dom';
import Homepage from './Pages/Homepage';
import Navigation from './Components/Navigation';
import Errorpage from './Pages/Errorpage';
import SimpleLinearReg from './Pages/SimpleLinearReg';
import MultipleLinearReg from './Pages/MultipleLinearReg';
import LogisticReg from './Pages/LogisticReg';
import DecesionTree from './Pages/DecesionTree';
import RandomForest from './Pages/RandomForest';
import KMeans from './Pages/KMeans';
import Models from './Pages/Models';
import Footer from './Components/Footer';
function App() {
  return (
    <>
    <Navigation />
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="*" element={<Errorpage/>} />
      <Route path="/slr" element={<SimpleLinearReg/>} />
      <Route path="/mlr" element={<MultipleLinearReg/>} />
      <Route path="/lr" element={<LogisticReg/>} />
      <Route path="/dtree" element={<DecesionTree />} />
      <Route path="/rForest" element={<RandomForest />} />
      <Route path="/kMeans" element={<KMeans />} />
      <Route path="/models" element={<Models />}/>
    </Routes>
    <Footer />
    </>
  )
}

export default App;
