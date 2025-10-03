
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import About from './pages/About'
import Infos from './pages/Infos';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="App">

      <div className='SidebarDiv' >
        <Sidebar></Sidebar>
      </div>
     
      <div className='Routes-list' >
         <Navbar></Navbar>
        <Routes>
          <Route path='/' element={<Home></Home>} />
          <Route path='/about' element={<About></About>} />
          <Route path='/informations' element={<Infos></Infos>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
