"use client";

import { useEffect, useState } from "react";


export default function Header() {

  const [menuOpen,setMenuOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);



  useEffect(()=>{

    function handleScroll(){

      setScrolled(window.scrollY > 40);

    }


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return()=>{

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  },[]);





  return (

<header

className={`

fixed
top-0
left-0

w-full

z-[100]

px-3
md:px-6

pt-4


transition-all


${

scrolled

?

"scale-[0.98]"

:

""

}

`}

>




<nav

className="

max-w-7xl

mx-auto


rounded-[28px]


border

border-[#FFE51A]/30


bg-[#07000F]/85


backdrop-blur-xl


shadow-[0_0_40px_rgba(255,60,168,.15)]


px-4
md:px-6


py-3


flex

items-center

justify-between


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
md:text-5xl

"

>

⛵

</div>



<div>



<h1

className="

cv-title

text-xl
md:text-3xl

text-[#FFE51A]

leading-none

"

>

COPA VELA

</h1>



<p

className="

text-[10px]
md:text-xs

tracking-[0.35em]

font-black

text-[#14D9F5]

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

xl:flex

items-center

gap-7

uppercase

font-black

text-sm

"

>


<a className="text-[#FFE51A] hover:text-[#14D9F5] transition cursor-pointer">

Programação

</a>


<a className="text-[#FFE51A] hover:text-[#14D9F5] transition cursor-pointer">

Artistas

</a>


<a className="text-[#FFE51A] hover:text-[#14D9F5] transition cursor-pointer">

Jogos

</a>


<a className="text-[#FFE51A] hover:text-[#14D9F5] transition cursor-pointer">

Criadores

</a>



</div>









{/* AÇÕES */}



<div

className="

flex

items-center

gap-2

"

>









{/* DARK */}


<button

className="


hidden

lg:flex


items-center

gap-2


h-12


px-4


rounded-2xl


bg-[#9B74F7]/20


border

border-[#9B74F7]


text-[#DCCFFF]


font-black


text-xs


hover:scale-105


transition


"

>


<span className="text-xl">

🌙

</span>


<span>

DARK

</span>


</button>









{/* ACESSIBILIDADE */}



<button


className="

flex

items-center


gap-2


h-12


px-4


rounded-2xl


bg-[#14D9F5]/20


border

border-[#14D9F5]


text-[#14D9F5]


font-black


text-xs


hover:scale-105


transition


"

>


<span className="text-xl">

♿

</span>



<span className="hidden lg:block">

ACESSO

</span>


</button>









{/* MENU */}



<button


onClick={()=>setMenuOpen(!menuOpen)}



className="


flex


items-center


gap-2


h-12


px-4


rounded-2xl



bg-[#FF3CA8]/20



border

border-[#FF3CA8]



text-[#FF3CA8]



font-black



text-xs



hover:scale-105



transition



"

>


<span className="text-2xl">

☰

</span>



<span className="hidden lg:block">

MENU

</span>


</button>






</div>







</nav>









{/* MENU MOBILE */}



{

menuOpen && (


<div


className="


mt-4


rounded-[28px]


bg-[#07000F]/95


border

border-[#FFE51A]/40


backdrop-blur-xl


p-7


shadow-[0_0_50px_rgba(255,60,168,.35)]


"

>


<div

className="

flex

flex-col

gap-5

uppercase

font-black

text-xl

"


>


<a className="text-[#FFE51A]">

Programação

</a>


<a className="text-[#14D9F5]">

Artistas

</a>


<a className="text-[#FF3CA8]">

Jogos

</a>


<a className="text-[#A8F21D]">

Criadores

</a>


<a className="text-[#FFE51A]">

Meu ID

</a>


</div>


</div>


)

}



</header>


  );

}