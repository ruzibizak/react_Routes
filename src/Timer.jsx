import React, { useState, useEffect } from 'react';

function Timer() {
  // Countdown state
  const [countdown, setCountdown] = useState(10);
  // Stopwatch state
  const [stopwatch, setStopwatch] = useState(0);
  const [running, setRunning] = useState(false);

  // Countdown effect
  useEffect(() => {
    if (countdown > 0) {
      const interval = setInterval(() => setCountdown(c => c - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [countdown]);

  // Stopwatch effect
  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => setStopwatch(s => s + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">Timer Dashboard</h1>
        
        {/* Countdown */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-2 text-gray-700">Countdown</h2>
          <div className="text-4xl font-mono text-red-500 mb-2">{countdown}</div>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => setCountdown(10)}
            disabled={countdown === 10}
          >
            Reset Countdown
          </button>
        </div>

        {/* Stopwatch */}
        <div>
          <h2 className="text-lg font-semibold mb-2 text-gray-700">Stopwatch</h2>
          <div className="text-4xl font-mono text-green-500 mb-2">{stopwatch}</div>
          <div className="flex gap-2">
            <button
              className={`px-4 py-2 rounded ${running ? 'bg-gray-400' : 'bg-green-500 hover:bg-green-600'} text-white`}
              onClick={() => setRunning(true)}
              disabled={running}
            >
              Start
            </button>
            <button
              className={`px-4 py-2 rounded ${!running ? 'bg-gray-400' : 'bg-yellow-500 hover:bg-yellow-600'} text-white`}
              onClick={() => setRunning(false)}
              disabled={!running}
            >
              Stop
            </button>
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              onClick={() => { setStopwatch(0); setRunning(false); }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timer;