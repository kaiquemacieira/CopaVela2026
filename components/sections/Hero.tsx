"use client";

import { motion } from "framer-motion";
import Countdown from "./Countdown";


export default function Hero() {

  return (

    <section

      className="
      relative
      min-h-screen
      overflow-x-hidden
      flex
      items-center
      justify-center
      bg-[#14D9F5]
      px-6
      "

    >



      {/* FORMAS NEON */}


      <div

        className="
        absolute
        top-[-120px]
        left-[-120px]
        w-[500px]
        h-[300px]
        bg-[#FF3CA8]
        rotate-[25deg]
        opacity-80
        "

      />



      <div

        className="
        absolute
        bottom-[-120px]
        right-[-120px]
        w-[550px]
        h-[320px]
        bg-[#A8F21D]
        rotate-[-20deg]
        opacity-80
        "

      />




      <div

        className="
        absolute
        top-32
        right-10
        w-80
        h-80
        bg-[#9B74F7]
        rotate-[25deg]
        opacity-70
        "

      />





      {/* HALFTONE */}


      <div

        className="
        absolute
        inset-0
        halftone
        opacity-30
        "

      />






      {/* CONTEÚDO */}


      <motion.div


        initial={{

          opacity:0,
          y:40

        }}


        animate={{

          opacity:1,
          y:0

        }}


        transition={{

          duration:1

        }}



        className="
        relative
        z-20
        text-center
        text-black
        pt-20
        "

      >







        {/* BARQUINHO */}



        <motion.div


          animate={{

            x:[
              -15,
              15,
              -15
            ],


            y:[
              0,
              -12,
              0
            ]

          }}



          transition={{

            duration:4,
            repeat:Infinity,
            ease:"easeInOut"

          }}



          className="

          relative
          z-50
          text-7xl
          sm:text-8xl
          md:text-[160px]
          mb-[-20px]
          drop-shadow-2xl

          "

        >

          ⛵


        </motion.div>







        {/* ONDAS */}



        <motion.div



          animate={{

            x:[
              0,
              20,
              0
            ]

          }}



          transition={{

            duration:3,
            repeat:Infinity,
            ease:"easeInOut"

          }}




          className="

          relative
          z-40
          text-3xl
          sm:text-5xl
          md:text-6xl
          text-[#5820D6]
          font-black
          tracking-[0.2em]

          "

        >

          ~~~~~~~~~


        </motion.div>








        {/* TITULO */}



        <h1


          className="

          cv-title
          text-7xl
          sm:text-8xl
          md:text-[11rem]
          leading-[0.8]

          "

        >

          COPA

          <br />

          VELA


        </h1>







        {/* ANO */}



        <div


          className="

          inline-block
          mt-6
          bg-black
          text-white
          px-8
          py-3
          rotate-[-5deg]

          "

        >


          <span


            className="

            text-4xl
            sm:text-5xl
            md:text-7xl
            font-black

            "

          >

            2026


          </span>



        </div>







        <p


          className="

          mt-8
          text-lg
          sm:text-xl
          md:text-3xl
          font-black
          uppercase

          "

        >

          Onde o São Francisco
          encontra a música.


        </p>







        <p


          className="

          mt-4
          uppercase
          tracking-[0.5em]
          font-bold
          text-sm

          "

        >

          PAULO AFONSO


        </p>







        {/* COUNTDOWN */}



        <Countdown />







        {/* BOTÕES */}




        <div


          className="

          mt-10
          flex
          flex-col
          md:flex-row
          gap-5
          justify-center

          "

        >



          <button


            className="

            px-8
            py-5
            bg-black
            text-white
            font-black
            uppercase
            rotate-[-3deg]
            hover:scale-105
            transition

            "

          >

            Entrar na experiência


          </button>






          <button


            className="

            px-8
            py-5
            bg-white
            border-4
            border-black
            text-black
            font-black
            uppercase
            rotate-[3deg]
            hover:scale-105
            transition

            "

          >

            Criar Copa Vela ID


          </button>





        </div>







      </motion.div>





    </section>

  );

}