"use client";

import { useEffect, useState } from "react";

export default function Countdown() {

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });


  useEffect(() => {

    const eventDate = new Date("2026-08-28T18:00:00").getTime();


    const interval = setInterval(() => {

      const now = new Date().getTime();

      const distance = eventDate - now;


      const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
      );


      const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
      );


      const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
      );


      const seconds = Math.floor(
        (distance / 1000) % 60
      );


      setTime({
        days,
        hours,
        minutes,
        seconds,
      });


    },1000);


    return () => clearInterval(interval);


  },[]);



  const boxes = [
    {
      value: time.days,
      label:"DIAS"
    },
    {
      value: time.hours,
      label:"HORAS"
    },
    {
      value: time.minutes,
      label:"MIN"
    },
    {
      value: time.seconds,
      label:"SEG"
    },
  ];


  return (

    <div
      className="
      mt-12
      flex
      justify-center
      gap-3
      md:gap-5
      "
    >

      {boxes.map((item)=>(

        <div
          key={item.label}
          className="
          w-20
          md:w-28
          rounded-2xl
          bg-white/10
          backdrop-blur-md
          border
          border-white/20
          p-4
          "
        >

          <div
            className="
            text-3xl
            md:text-5xl
            font-black
            text-yellow-400
            "
          >
            {String(item.value).padStart(2,"0")}
          </div>


          <div
            className="
            text-xs
            text-white/70
            mt-2
            "
          >
            {item.label}
          </div>


        </div>

      ))}


    </div>

  );

}