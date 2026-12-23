import { useState } from 'react';
import Header from './components/Headers.jsx'
import Input from './components/Input.jsx';
import Results from './components/Results.jsx';

function App() {


  const [userInput, setUserInput] = useState({
    initialInvestment:10,
    annualInvestment: 1,
    expectedReturn: 2,
    duration: 5
  });

  const inputIsValid = userInput.duration >= 1
  function handleChange(inputIdentifier, newValue){
    setUserInput(prevInput =>{
        return{
            ...prevInput,
            [inputIdentifier]: +newValue
        };
  
    });
  }


  return (
    <>
    <div>
      <Header/>
      <Input onChange = {handleChange} userInput = {userInput}/>
      {!inputIsValid && <p> Esta mal </p>}
      {inputIsValid && <Results input ={userInput}/>}
    </div>
    </>
  );
}

export default App;
