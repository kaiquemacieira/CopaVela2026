"use client";

import Reveal from "@/components/ui/Reveal";


export default function Footer() {


  return (

    <footer

      className="
      relative
      overflow-hidden
      bg-[#07000F]
      px-6
      pt-32
      pb-10
      "

    >






      {/* FORMAS DE FUNDO */}


      <div

        className="
        absolute
        top-[-120px]
        left-1/2
        -translate-x-1/2
        w-[600px]
        h-[300px]
        bg-[#14D9F5]
        opacity-10
        blur-[120px]
        "

      />




      <div

        className="
        absolute
        bottom-0
        right-[-100px]
        cv-triangle
        opacity-10
        "

      />







      <div

        className="
        relative
        max-w-6xl
        mx-auto
        "

      >






        <Reveal>


        <h2

          className="
          cv-title
          text-center
          text-7xl
          md:text-[10rem]
          leading-[0.75]
          text-[#FFE51A]
          neon-yellow
          "

        >

          COPA

          <br/>

          VELA


        </h2>


        </Reveal>









        <Reveal delay={0.2}>


        <p

          className="
          mt-8
          text-center
          text-xl
          md:text-3xl
          font-black
          text-[#14D9F5]
          "

        >

          Onde o São Francisco encontra a música.

        </p>


        </Reveal>









        <Reveal delay={0.35}>


        <div

          className="
          mt-12
          flex
          flex-wrap
          justify-center
          gap-5
          "

        >


          <a

            className="
            px-8
            py-4
            rounded-full
            bg-[#FF3CA8]
            text-[#07000F]
            font-black
            uppercase
            hover:scale-105
            transition
            "

          >

            Instagram

          </a>





          <a

            className="
            px-8
            py-4
            rounded-full
            bg-[#14D9F5]
            text-[#07000F]
            font-black
            uppercase
            hover:scale-105
            transition
            "

          >

            Localização

          </a>






          <a

            className="
            px-8
            py-4
            rounded-full
            bg-[#FFE51A]
            text-[#07000F]
            font-black
            uppercase
            hover:scale-105
            transition
            "

          >

            Contato

          </a>



        </div>


        </Reveal>









        <div

          className="
          mt-20
          border-t
          border-white/10
          pt-8
          text-center
          text-white/50
          text-sm
          "

        >


          COPA VELA EXPERIENCE 2026

          <br/>

          Paulo Afonso • Bahia


        </div>






      </div>






    </footer>

  );

}
