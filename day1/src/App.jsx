
import './App.css'
import Greetings from './components/greetings';


function App() {
  let name="Arcite";
  let founded=2015;

  return (
    <>
    {/* <Greetings name={name} founded={founded}/> */}
    <Greetings name={name}/>
    </>
    
  )
}

export default App;
