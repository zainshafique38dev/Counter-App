
import './App.css';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useState } from 'react';
function App() {
  const [counter, setCounter] = useState(0);
  const handleClick1 = () => {
      setCounter(counter + 1);
  }
  const handleClick2 = () => {
      if(counter===0)
      {
        return 0;
      }
      else{
        setCounter(counter - 1);
      }
  }
  return (
    <div className="App">
    <div className='container'>
      <div className='total_amount_card'>
        <div className='right'></div>
        <div className='card_text'>
          <h3 className='total_amount_heading'>{counter}</h3>
        </div>
      </div>
    <form >
      <div className='button_collection'>
        <Stack direction="row" spacing={2}>
          <Button onClick={handleClick1} variant='contained' className='btn_one'>+</Button>
          <Button onClick={handleClick2} variant='contained' className='btn_two'>-</Button>
        </Stack>
         
      </div>
    </form>
    </div>
    </div>
  );
}

export default App;
