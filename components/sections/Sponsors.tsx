"use client";

import Reveal from "@/components/ui/Reveal";


export default function Sponsors() {


  const sponsors = [

    {
      name:"Patrocinador Oficial",
      color:"#FFE51A"
    },


    {
      name:"Parceiro Cultural",
      color:"#14D9F5"
    },


    {
      name:"Apoio",
      color:"#FF3CA8"
    },


    {
      name:"Realização",
      color:"#A8F21D"
    }

  ];



  return (

    <section

      className="
      relative
      overflow-hidden
      py-32
      px-6
      bg-[#07000F]
      "

    >






      {/* LUZES */}


      <div

        className="
        absolute
        top-[-100px]
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[300px]
        bg-[#FFE51A]
        opacity-10
        blur-[120px]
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
          text-[#14D9F5]
          uppercase
          tracking-[0.5em]
          font-black
          text-xs
          "

        >

          Parceiros

        </p>





        <h2

          className="
          cv-title
          mt-5
          text-7xl
          md:text-[9rem]
          leading-[0.8]
          text-[#FFE51A]
          neon-yellow
          "

        >

          QUEM

          <br/>

          FAZ


        </h2>



        </Reveal>









        <Reveal delay={0.2}>


        <p

          className="
          mt-6
          max-w-2xl
          text-white/60
          text-lg
          "

        >

          Grandes marcas e parceiros que tornam a experiência Copa Vela possível.

        </p>


        </Reveal>









        <div

          className="
          mt-16
          flex
          flex-wrap
          justify-center
          gap-10
          "

        >






        {sponsors.map((item,index)=>(


          <Reveal

            key={item.name}

            delay={index * .15}

          >



          <div

            className="
            group
            relative
            w-64
            h-36
            flex
            items-center
            justify-center
            rounded-3xl
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            hover:scale-105
            transition
            "

          >



            <div

              className="
              absolute
              inset-0
              opacity-0
              group-hover:opacity-20
              blur-2xl
              transition
              "

              style={{

                backgroundColor:item.color

              }}

            />






            <span

              className="
              relative
              z-10
              text-white
              font-black
              uppercase
              tracking-widest
              text-sm
              text-center
              "

            >

              {item.name}

            </span>




          </div>





          </Reveal>



        ))}



        </div>







      </div>






    </section>

  );

}