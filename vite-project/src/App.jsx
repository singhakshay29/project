import { useEffect, useState } from "react";
import "./App.css";

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

function App() {
  const [num, setNum] = useState(-1);
  const [logs, setLogs] = useState([]);
  const [input, setInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState(null);

  const handleStart = () => {
    if (!input) return;
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setNum(-1);
    setInput('');
  };

  useEffect(() => {
    if (!isRunning || !input) return;

    const delay = Number(input) * 1000;

    const timer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * arr.length);
      setNum(randomIndex);
      setStartTime(Date.now());
    }, delay);

    return () => clearInterval(timer);
  }, [isRunning, input]);

  return (
    <>
      <h2>Box Hunt</h2>

      <div className='center'>
        <div className='main'>
          <div className='btnSection'>
            <button onClick={() => handleStart()} className='btn'>
              Start
            </button>
            <button className='btn' onClick={() => handlePause()}>
              Pause
            </button>
            <button className='btn' onClick={() => handleReset()}>
              Reset
            </button>
            <input
              className='input'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Enter value'></input>
          </div>

          <div className='boxModal'>
            <div className='gridSection'>
              {arr?.map((_, index) => {
                return (
                  <div
                    onClick={() => {
                      if (!isRunning) return;
                      if (index === num && startTime) {
                        const reaction = (Date.now() - startTime) / 1000;
                        setLogs((prev) => {
                          const prevTotal =
                            prev.length > 0 ? prev[prev.length - 1].time : 0;
                          const newTotal = Number(
                            (prevTotal + reaction).toFixed(2)
                          );
                          return [...prev, { time: newTotal }];
                        });
                      }
                    }}
                    className={`box ${index === num ? "showRed" : ""}`}
                    key={index}></div>
                );
              })}
              <div></div>
            </div>

            <div className='tableSection'>
              <div>
                <div>Mouse Click Number</div>
                <div className='clickValue'>
                  {logs.map((item, index) => (
                    <div key={item.click}>{index + 1}</div>
                  ))}
                </div>
              </div>
              <div>
                <div>Reaction Time</div>
                <div className='clickValue'>
                  {" "}
                  {logs.map((item) => (
                    <div key={item.click}>{item.time}s</div>
                  ))}
                </div>
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
      <section id='spacer'></section>
    </>
  );
}

export default App;
