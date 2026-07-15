"use client";

import { useEffect, useState } from "react";


export default function Header() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);



  useEffect(() => {

    function handleScroll() {

      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

    }


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  }, []);




  return (

    <header

      className={`
      fixed
      top-0
      left-0
      w-full
      h-24
      z-[100]
      px-6
      flex
      items-center

      transition-colors
      duration-300

      ${
        scrolled
        ? "bg-black/60 backdrop-blur-xl shadow-xl"
        : "bg-transparent"
      }

      `}

    >



      <nav

        className="
        w-full
        max-w-7xl
        mx-auto
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-white/20
        bg-white/10
        backdrop-blur-xl
        px-6
        py-4
        text-white
        "

      >




        {/* LOGO */}

        <div
          className="
          flex
          items-center
          gap-3
          "
        >

          <div
            className="
            text-4xl
            "
          >
            ⛵
          </div>



          <div>

            <h1
              className="
              font-black
              text-lg
              leading-none
              "
            >
              COPA VELA
            </h1>


            <p
              className="
              text-xs
              tracking-[0.25em]
              text-white/70
              "
            >
              PAULO AFONSO 2026
            </p>


          </div>


        </div>






        {/* MENU DESKTOP */}


        <div

          className="
          hidden
          md:flex
          items-center
          gap-8
          text-sm
          "

        >


          <a className="hover:text-yellow-400 transition cursor-pointer">
            Programação
          </a>


          <a className="hover:text-yellow-400 transition cursor-pointer">
            Artistas
          </a>


          <a className="hover:text-yellow-400 transition cursor-pointer">
            Jogos
          </a>


          <a className="hover:text-yellow-400 transition cursor-pointer">
            Criadores
          </a>


          <a
            className="
            text-yellow-400
            font-bold
            cursor-pointer
            "
          >
            Meu ID
          </a>


        </div>







        {/* BOTÕES */}


        <div
          className="
          flex
          items-center
          gap-4
          "
        >


          <button
            className="
            text-xl
            hover:scale-110
            transition
            "
            aria-label="Modo escuro"
          >
            🌙
          </button>



          <button
            className="
            text-xl
            hover:scale-110
            transition
            "
            aria-label="Acessibilidade"
          >
            🤟
          </button>




          <button

            onClick={() => setMenuOpen(!menuOpen)}

            className="
            md:hidden
            text-2xl
            "

          >

            ☰

          </button>


        </div>



      </nav>







      {/* MENU MOBILE */}



      {

        menuOpen && (

          <div

            className="
            absolute
            top-24
            left-6
            right-6
            md:hidden
            rounded-2xl
            bg-black/90
            backdrop-blur-xl
            border
            border-white/20
            p-6
            text-white
            "

          >


            <div
              className="
              flex
              flex-col
              gap-5
              "
            >

              <a>
                Programação
              </a>

              <a>
                Artistas
              </a>

              <a>
                Jogos
              </a>

              <a>
                Criadores
              </a>

              <a
                className="
                text-yellow-400
                "
              >
                Meu ID
              </a>


            </div>


          </div>

        )

      }



    </header>

  );

}