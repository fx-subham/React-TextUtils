import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Textform from './Components/Textform';
// import About from './Components/About';
function App() {
  return (
  <>
  <Navbar  title="TextUtils" aboutTextutils='About-TextUtils'/>
  <div className="container">
    
    {/* <Textform heading="Enter the text to analyze"/> */}

  </div>
  <Textfor/>
  {/* <About/> */}

  </>
  );
}

export default App;
