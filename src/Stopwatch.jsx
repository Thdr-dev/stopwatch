import { useState, useEffect, useRef } from "react";

function Stopwatch() {
    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0);

    useEffect(() => {
        if (isRunning) {
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        }

        return () => {
            clearInterval(intervalIdRef.current);
        };
    }, [isRunning]);

    function start() {
        setIsRunning(true);

        startTimeRef.current = Date.now() - elapsedTime;
        // console.log(startTimeRef.current);
    }

    function stop() {
        setIsRunning(false);

        clearInterval(intervalIdRef.current);
    }

    function reset() {
        setElapsedTime(0);
        setIsRunning(false);
        clearInterval(intervalIdRef.current);
    }

    function formatTime() {
        const hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
        const seconds = Math.floor((elapsedTime / 1000) % 60);
        const milliseconds = Math.floor(elapsedTime) % 1000;

        return `${String(hours).padStart(2, 0)}:${String(minutes).padStart(2, 0)}:${String(seconds).padStart(2, 0)}:${String(
            milliseconds,
        ).padStart(3, 0)}`;
    }

    return (
        <div className="stopwatch">
            <div className="display">{formatTime()}</div>
            <div className="controls">
                <button className="startBtn" onClick={start}>
                    Start
                </button>
                <button className="stopBtn" onClick={stop}>
                    Stop
                </button>
                <button className="resetBtn" onClick={reset}>
                    Reset
                </button>
            </div>
        </div>
    );
}

export default Stopwatch;
