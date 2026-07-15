"use client";

import { motion } from "framer-motion";
import Countdown from "./Countdown";


export default function Hero() {

  return (

    <section
      className="
      relative
      min-h-screen
      overflow-hidden
      flex
      items-center
      justify-center
      bg-gradient-to-b
      from-blue-700
      via-blue-950
      to-black
      px-6
      "
    >


      {/* brilho do sol */}

      <div
        className="
        absolute
        top-24
        left-1/2
        -translate-x-1/2
        w-96
        h-96
        rounded-full
        bg-yellow-400/20
        blur-3xl
        "
      />



      {/* luz de palco */}

      <div
        className="
        absolute
        bottom-0
        left-0
        w-full
        h-64
        bg-gradient-to-t
        from-black
        to-transparent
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
        z-10
        text-center
        text-white
        pt-24
        "
      >




        {/* BARCO */}

        <motion.div

          animate={{
            x:[-10,10,-10],
            y:[0,-8,0]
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
          mb-[-10px]
          translate-y-8
          "
        >

          ⛵

        </motion.div>




        {/* ONDAS */}

        <motion.div

          animate={{
            x:[0,20,0]
          }}

          transition={{
            duration:3,
            repeat:Infinity,
            ease:"easeInOut"
          }}

          className="
          relative
          z-40
          text-blue-300/70
          text-3xl
          tracking-widest
          -mb-3
          "
        >

          ~~~~~~~~

        </motion.div>






        <h1
          className="
          relative
          z-20
          text-5xl
          md:text-8xl
          font-black
          tracking-tight
          "
        >

          COPA VELA

          <br />

          <span
            className="
            text-yellow-400
            "
          >
            EXPERIENCE
          </span>


        </h1>





        <p
          className="
          mt-6
          text-xl
          md:text-2xl
          text-white/80
          "
        >
          Onde o São Francisco encontra a música.
        </p>





        <p
          className="
          mt-3
          text-sm
          uppercase
          tracking-[0.5em]
          text-white/60
          "
        >
          PAULO AFONSO 2026
        </p>






        <Countdown />







        <div
          className="
          mt-10
          flex
          flex-col
          md:flex-row
          gap-4
          justify-center
          "
        >


          <button
            className="
            px-8
            py-4
            rounded-full
            bg-yellow-400
            text-black
            font-bold
            hover:scale-105
            transition
            "
          >
            Entrar na experiência
          </button>





          <button
            className="
            px-8
            py-4
            rounded-full
            border
            border-white/30
            hover:bg-white/10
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