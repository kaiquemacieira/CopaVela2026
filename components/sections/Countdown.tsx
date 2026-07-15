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


    const eventDate =
      new Date("2026-08-28T18:00:00").getTime();



    const interval = setInterval(() => {


      const now =
        new Date().getTime();



      const distance =
        eventDate - now;



      if(distance <= 0){

        setTime({

          days:0,
          hours:0,
          minutes:0,
          seconds:0

        });

        return;

      }




      setTime({

        days:
        Math.floor(
          distance /
          (1000 * 60 * 60 * 24)
        ),


        hours:
        Math.floor(
          (distance /
          (1000 * 60 * 60)) % 24
        ),



        minutes:
        Math.floor(
          (distance /
          (1000 * 60)) % 60
        ),



        seconds:
        Math.floor(
          (distance /
          1000) % 60
        ),

      });



    },1000);



    return () =>
      clearInterval(interval);



  },[]);





  const boxes = [

    {
      value: time.days,
      label:"DIAS",
      color:"#FF3CA8"
    },


    {
      value: time.hours,
      label:"HORAS",
      color:"#9B74F7"
    },


    {
      value: time.minutes,
      label:"MIN",
      color:"#A8F21D"
    },


    {
      value: time.seconds,
      label:"SEG",
      color:"#FFE51A"
    },


  ];





  return (


    <div

      className="
      mt-12
      flex
      justify-center
      gap-3
      md:gap-6
      "

    >



      {boxes.map((item)=>(


        <div

          key={item.label}

          style={{
            backgroundColor:item.color
          }}

          className="
          w-20
          md:w-32
          h-24
          md:h-36
          flex
          flex-col
          justify-center
          items-center
          rotate-[-4deg]
          border-4
          border-black
          shadow-xl
          "

        >



          <div

            className="
            text-4xl
            md:text-7xl
            leading-none
            font-black
            text-black
            "

          >

            {
              String(item.value)
              .padStart(2,"0")
            }


          </div>





          <div

            className="
            mt-2
            text-xs
            md:text-sm
            font-black
            tracking-widest
            text-black
            "

          >

            {item.label}


          </div>




        </div>



      ))}




    </div>


  );


}