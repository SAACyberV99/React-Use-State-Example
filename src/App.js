import { useState, useEffect } from 'react';

export default function Chronometer() {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let intervalId;
        if (isRunning) {
            intervalId = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000);
        }
        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [isRunning]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleStart = () => setIsRunning(true);
    const handlePause = () => setIsRunning(false);
    const handleReset = () => {
        setIsRunning(false);
        setTime(0);
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Chronometer</h1>
        <h2>{formatTime(time)}</h2>
        <div>
            {!isRunning ? (
            <button onClick={handleStart}>Start</button>
            ) : (
            <button onClick={handlePause}>Pause</button>
            )}
            <button onClick={handleReset} style={{ marginLeft: '10px' }}>
                Reset
            </button>
        </div>
            <p>Status: {isRunning ? 'Running' : 'Paused'}</p>
        </div>
    );
}