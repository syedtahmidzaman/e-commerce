import React, { useEffect, useState } from "react";

const Timer = () => {

  const targetDate = new Date().getTime() + 3 * 24 * 60 * 60 * 1000; 

  const [timeLeft, setTimeLeft] = useState(targetDate - new Date().getTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - new Date().getTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <div>
        <div className="flex justify-start gap-4 mt-10 ">
            <div className="bg-red-500 w-5 h-10 rounded-md ml-6  " >
            <h1 className="text-red-500">.</h1>

        </div>
        <div> 
            <h1 className="font-bold text-3xl text-red-500" >Today’s</h1>
        </div>
        </div>

        <div className="flex items-center gap-8 p-4 bg-gray-100  ml-5 ">
      
      <h1 className="text-3xl font-bold">
        Flash Sales
      </h1>

      <div className="flex gap-6 text-center">
        
        <div>
          <p className="text-sm">Days</p>
          <h2 className="text-3xl font-bold">{days}</h2>
        </div>

        <span className="text-gray-500 text-3xl font-bold">:</span>

        <div>
          <p className="text-sm">Hours</p>
          <h2 className="text-3xl font-bold">{hours}</h2>
        </div>

        <span className="text-gray-500 text-3xl font-bold">:</span>

        <div>
          <p className="text-sm">Minutes</p>
          <h2 className="text-3xl font-bold">{minutes}</h2>
        </div>

        <span className="text-gray-500 text-3xl font-bold">:</span>

        <div>
          <p className="text-sm">Seconds</p>
          <h2 className="text-3xl font-bold">{seconds}</h2>
        </div>

      </div>

    </div>
    </div>
  );
};

export default Timer;