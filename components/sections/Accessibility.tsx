"use client";

import Reveal from "@/components/ui/Reveal";


export default function Accessibility() {


  return (

    <section

      className="
      relative
      overflow-hidden
      py-28
      px-6
      bg-[#07000F]
      "

    >





      {/* FORMAS FESTIVAL */}


      <div

        className="
        absolute
        top-[-100px]
        left-[-100px]
        w-96
        h-96
        bg-[#14D9F5]
        rounded-full
        opacity-20
        blur-3xl
        "

      />



      <div

        className="
        absolute
        bottom-[-120px]
        right-[-120px]
        w-96
        h-96
        bg-[#FFE51A]
        rotate-45
        opacity-10
        blur-3xl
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


        <p

          className="
          uppercase
          tracking-[0.5em]
          text-[#14D9F5]
          font-black
          text-xs
          "

        >

          Inclusão no festival

        </p>


        </Reveal>









        <Reveal delay={0.15}>


        <h2

          className="
          cv-title
          mt-6
          text-7xl
          md:text-[9rem]
          leading-[0.8]
          text-[#FFE51A]
          neon-yellow
          "

        >

          COPA

          <br/>

          ACESSÍVEL


        </h2>


        </Reveal>









        <Reveal delay={0.3}>


        <div

          className="
          mt-10
          grid
          md:grid-cols-3
          gap-6
          "

        >





          <div

            className="
            cv-glass
            rounded-3xl
            p-8
            border
            border-[#14D9F5]/40
            "

          >

            <div
              className="
              text-5xl
              "
            >
              ♿
            </div>


            <h3

              className="
              mt-5
              text-2xl
              font-black
              text-white
              "

            >

              Acesso

            </h3>


            <p

              className="
              mt-3
              text-white/60
              "

            >

              Estrutura preparada para todos.

            </p>


          </div>








          <div

            className="
            cv-glass
            rounded-3xl
            p-8
            border
            border-[#FF3CA8]/40
            "

          >

            <div
              className="
              text-5xl
              "
            >
              💙
            </div>


            <h3

              className="
              mt-5
              text-2xl
              font-black
              text-white
              "

            >

              Conforto

            </h3>


            <p

              className="
              mt-3
              text-white/60
              "

            >

              Experiência pensada para famílias.

            </p>


          </div>









          <div

            className="
            cv-glass
            rounded-3xl
            p-8
            border
            border-[#A8F21D]/40
            "

          >

            <div
              className="
              text-5xl
              "
            >
              🎪
            </div>


            <h3

              className="
              mt-5
              text-2xl
              font-black
              text-white
              "

            >

              Festival

            </h3>


            <p

              className="
              mt-3
              text-white/60
              "

            >

              Diversão para todos os públicos.

            </p>


          </div>






        </div>


        </Reveal>









        <Reveal delay={0.5}>


        <div

          className="
          mt-12
          p-8
          rounded-[32px]
          bg-gradient-to-r
          from-[#14D9F5]/20
          via-[#FF3CA8]/20
          to-[#FFE51A]/20
          border
          border-white/10
          "

        >

          <p

            className="
            text-xl
            md:text-3xl
            font-black
            text-white
            "

          >

            Retire seu kit de conforto e viva a experiência Copa Vela.

          </p>


        </div>


        </Reveal>






      </div>





    </section>

  );

}