import { useState, useEffect, useRef  } from 'react'
import './App.css'

function App() {
  const [code, setCode] = useState("Click 'Generate OTP' to get a code");
  const [countDown, setCountDown] = useState("");
  const [count, setCount] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const handleClick = () => { 
    setCountDown(`Expires in: ${count} seconds`)
    
    let otp = "";
    const characters = "0123456789"
    for (let i = 0; i < 6; i++) {
      const randomIndex = Math.floor(Math.random() * 10);
      otp += characters[randomIndex];
    }

    setCode(otp);
    setCount(5);
    setIsActive(true);

    setCountDown("Expires in: 5 seconds")
  }

  useEffect(() => {
    let timer;

    if (isActive && count > 0) {
      setCountDown(`Expires in: ${count} seconds`);

      timer = setInterval(() => {
        setCount((pCount) => pCount - 1);
      }, 1000) 
    } else if (isActive && count === 0) {
      setIsActive(false);
      setCountDown("OTP expired. Click the button to generate a new OTP.");
      clearInterval(timer)
    }

    return () => clearInterval(timer)
  }, [isActive, count]);

  return (
    <div className="container">
      <h1 id="otp-title">
        OTP Generator
      </h1>
      <h2 id="otp-display">
        {code}
      </h2>
      <p id="otp-timer" aria-live="polite">
        {countDown}
      </p>
      <button 
        disabled={isActive} 
        style={{ cursor: isActive ? "not-allowed" : "pointer" }} 
        onClick={handleClick} 
        id="generate-otp-button"
      >
        Generate OTP
      </button>
    </div>
  )
};

export default App;