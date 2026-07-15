"use client";

import Countdown from "./Countdown";
import Reveal from "@/components/ui/Reveal";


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
      bg-[#07000F]
      px-6
      py-32
      "

    >





      {/* TEXTURA */}

      <div
        className="
        absolute
        inset-0
        halftone
        opacity-30
        "
      />







      {/* FORMAS GEOMÉTRICAS */}


      <div

        className="
        cv-shape
        cv-triangle
        top-20
        left-[-80px]
        float-slow
        "

      />





      <div

        className="
        absolute
        top-32
        right-[-120px]
        w-72
        h-72
        bg-[#FF3CA8]
        rotate-45
        opacity-20
        blur-3xl
        float-slow
        "

      />





      <div

        className="
        absolute
        bottom-[-80px]
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[200px]
        bg-[#14D9F5]
        opacity-20
        blur-[120px]
        "

      />








      {/* CONFETES */}


      <div

        className="
        absolute
        inset-0
        pointer-events-none
        "

      >


        <span
          className="
          confetti
          absolute
          top-24
          left-20
          text-[#FFE51A]
          "
        >
          ✦
        </span>



        <span
          className="
          confetti
          absolute
          top-40
          right-20
          text-[#FF3CA8]
          "
        >
          ◆
        </span>




        <span
          className="
          confetti
          absolute
          bottom-40
          left-32
          text-[#14D9F5]
          "
        >
          ✦
        </span>




        <span
          className="
          confetti
          absolute
          bottom-32
          right-40
          text-[#A8F21D]
          "
        >
          ◆
        </span>



      </div>









      {/* CONTEÚDO */}



      <div

        className="
        relative
        z-10
        w-full
        max-w-6xl
        text-center
        "

      >







        <Reveal>


        <p

          className="
          uppercase
          tracking-[0.5em]
          text-[#14D9F5]
          font-black
          text-xs
          md:text-sm
          "

        >

          Paulo Afonso • Bahia • 2026

        </p>


        </Reveal>









        <Reveal delay={0.15}>


        <h1

          className="
          cv-title
          mt-6
          text-7xl
          md:text-[11rem]
          leading-[0.75]
          text-[#FFE51A]
          neon-yellow
          "

        >

          COPA

          <br />

          <span

            className="
            text-[#FF3CA8]
            "

          >

            VELA

          </span>


        </h1>


        </Reveal>









        <Reveal delay={0.25}>


        <h2

          className="
          cv-display
          mt-8
          text-4xl
          md:text-7xl
          text-white
          tracking-widest
          "

        >

          EXPERIENCE

          <span
            className="
            text-[#14D9F5]
            "
          >

            2026

          </span>


        </h2>


        </Reveal>









        <Reveal delay={0.35}>


        <p

          className="
          mt-6
          text-lg
          md:text-3xl
          text-[#A8F21D]
          font-bold
          "

        >

          Onde o São Franscisco encontra a música.

        </p>





        <div

          className="
          mt-3
          text-xs
          md:text-sm
          uppercase
          tracking-[0.4em]
          text-white/60
          "

        >

          Festival • Cultura • Esporte • Experiência

        </div>


        </Reveal>









        <Reveal delay={0.45}>


        <div

          className="
          mt-10
          "

        >

          <Countdown />

        </div>


        </Reveal>









        <Reveal delay={0.6}>


        <button

          className="
          mt-10
          px-12
          py-5
          rounded-full
          bg-[#FFE51A]
          text-[#07000F]
          font-black
          uppercase
          tracking-wider
          shadow-[0_0_50px_rgba(255,229,26,.5)]
          hover:scale-105
          transition
          "

        >

          Viva a experiência

        </button>


        </Reveal>







      </div>






    </section>

  );

}