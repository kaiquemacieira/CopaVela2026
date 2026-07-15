"use client";

import Reveal from "@/components/ui/Reveal";


export default function Gallery() {


  const moments = [

    {
      title:"Palco",
      text:"Música e grandes momentos",
      color:"#FF3CA8"
    },


    {
      title:"São Francisco",
      text:"O cenário da experiência",
      color:"#14D9F5"
    },


    {
      title:"Cultura",
      text:"Arte e identidade",
      color:"#FFE51A"
    },


    {
      title:"Festival",
      text:"Memórias inesquecíveis",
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






      {/* FORMAS */}


      <div

        className="
        absolute
        top-20
        right-[-150px]
        cv-triangle
        opacity-20
        rotate-12
        "

      />




      <div

        className="
        absolute
        bottom-[-100px]
        left-[-100px]
        w-96
        h-96
        bg-[#FF3CA8]
        rounded-full
        opacity-20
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

          Galeria

        </p>





        <h2

          className="
          cv-title
          mt-5
          text-7xl
          md:text-[10rem]
          leading-[0.8]
          text-[#FFE51A]
          neon-yellow
          "

        >

          VIVA

          <br/>

          O MOMENTO


        </h2>


        </Reveal>









        <div

          className="
          mt-14
          grid
          md:grid-cols-2
          gap-8
          "

        >




        {moments.map((item,index)=>(



          <Reveal

            key={item.title}

            delay={index * 0.15}

          >



          <div

            className="
            relative
            h-80
            rounded-[40px]
            overflow-hidden
            border
            border-white/10
            group
            "

          >



            {/* BLOCO DE IMAGEM TEMPORÁRIO */}

            <div

              className="
              absolute
              inset-0
              transition
              duration-700
              group-hover:scale-110
              "

              style={{

                background:
                `linear-gradient(
                135deg,
                ${item.color},
                #07000F
                )`

              }}

            />






            {/* TRIÂNGULOS DECORATIVOS */}


            <div

              className="
              absolute
              top-[-40px]
              right-[-30px]
              w-40
              h-40
              border-[30px]
              border-white/20
              rotate-45
              "

            />








            <div

              className="
              absolute
              bottom-0
              left-0
              right-0
              p-8
              bg-gradient-to-t
              from-black
              to-transparent
              "

            >


              <h3

                className="
                text-4xl
                font-black
                uppercase
                text-white
                "

              >

                {item.title}

              </h3>



              <p

                className="
                mt-2
                text-white/70
                "

              >

                {item.text}

              </p>



            </div>







          </div>



          </Reveal>



        ))}



        </div>







      </div>







    </section>

  );

}