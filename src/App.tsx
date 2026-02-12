import {useState, useEffect} from "react";

function App(){
    const [seconds, setSeconds] = useState(1500);
    const [running, setRunning] = useState(false);

    useEffect(()=> {
        if(!running) return;

        const timer = setInterval(() => {
            setSeconds((s)=> {
                if (s <= 0)return 0;
                return s - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    },[running]);
        const min = Math.floor(seconds /60);
        const sec = seconds % 60;
                                

        return(
            <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h1>{min}: {sec.toString().padStart(2, "0")}</h1>
            <button onClick={()=> setRunning(true)}>Start</button>
            <button onClick={()=> setRunning(false)}>Stop</button>
            <button onClick={()=> setSeconds(1500)}>Reset</button>
            </div>
        );
    }

    export default App;



