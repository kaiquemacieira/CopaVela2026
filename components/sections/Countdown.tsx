"use client";

import { useEffect, useState } from "react";


export default function Countdown() {


  const [time, setTime] = useState({

    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0

  });





  useEffect(() => {


    const eventDate = new Date("2026-09-04T18:00:00-03:00").getTime();





    function update() {


      const now =
        new Date().getTime();



      const distance =
        eventDate - now;





      if (distance <= 0) {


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
            (1000 * 60 * 60))
            % 24
          ),





        minutes:

          Math.floor(
            (distance /
            (1000 * 60))
            % 60
          ),






        seconds:

          Math.floor(
            (distance /
            1000)
            % 60
          )



      });



    }







    update();





    const timer =
      window.setInterval(
        update,
        1000
      );






    return () => {

      window.clearInterval(timer);

    };




  }, []);









  const boxes = [


    {

      value: time.days,

      label:"DIAS",

      color:
      "from-[#14D9F5] to-[#00C8FF]"


    },



    {

      value: time.hours,

      label:"HORAS",

      color:
      "from-[#FF3CA8] to-[#9B74F7]"


    },



    {

      value: time.minutes,

      label:"MIN",

      color:
      "from-[#9B74F7] to-[#5820D6]"


    },



    {

      value: time.seconds,

      label:"SEG",

      color:
      "from-[#A8F21D] to-[#FFE51A]"


    }


  ];









  return (


    <section

      className="
      mt-8
      w-full
      "

    >



      <div

        className="
        flex
        justify-center
        gap-2
        md:gap-5
        "

      >





        {

          boxes.map((item)=>(



            <div


              key={item.label}



              className={`

              w-[72px]

              md:w-28


              rounded-2xl


              bg-gradient-to-br


              ${item.color}


              p-3

              md:p-5



              shadow-[0_0_25px_rgba(255,229,26,.35)]


              text-center


              relative


              overflow-hidden


              `}


            >







              <div

                className="
                absolute
                inset-0
                bg-[#07000F]/20
                "

              />









              <div


                className="
                relative
                z-10


                text-2xl
                md:text-5xl


                font-black


                text-[#07000F]

                "

              >



                {
                  String(item.value)
                  .padStart(2,"0")
                }



              </div>









              <div


                className="
                relative
                z-10


                mt-1


                text-[10px]
                md:text-xs


                font-black


                tracking-widest


                text-[#07000F]/70


                "


              >


                {item.label}


              </div>






            </div>



          ))


        }




      </div>





    </section>



  );


}