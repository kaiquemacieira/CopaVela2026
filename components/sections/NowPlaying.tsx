"use client";

import { useEffect, useState } from "react";

import Reveal from "@/components/ui/Reveal";
import { programacao } from "@/data/programacao";

type Show = {
  id: number;
  artista: string;
  palco: string;
  inicio: string;
  fim: string;
};

export default function NowPlaying() {
  const [showAtual, setShowAtual] = useState<Show | null>(null);
  const [proximoShow, setProximoShow] = useState<Show | null>(null);
  const [eventoIniciado, setEventoIniciado] = useState(false);
  const [eventoEncerrado, setEventoEncerrado] = useState(false);

  useEffect(() => {
    const atualizarProgramacao = () => {
      const agora = new Date();

      const primeiroShow = new Date(programacao[0].inicio);

      const ultimoShow = new Date(
        programacao[programacao.length - 1].fim
      );

      if (agora < primeiroShow) {
        setEventoIniciado(false);
        setEventoEncerrado(false);
        setShowAtual(null);
        setProximoShow(programacao[0]);
        return;
      }

      if (agora > ultimoShow) {
        setEventoEncerrado(true);
        setEventoIniciado(true);
        setShowAtual(null);
        setProximoShow(null);
        return;
      }

      setEventoIniciado(true);
      setEventoEncerrado(false);

      let atual: Show | null = null;
      let proximo: Show | null = null;

      for (let i = 0; i < programacao.length; i++) {
        const show = programacao[i];

        const inicio = new Date(show.inicio);
        const fim = new Date(show.fim);

        if (agora >= inicio && agora <= fim) {
          atual = show;
          proximo = programacao[i + 1] ?? null;
          break;
        }

        if (agora < inicio) {
          proximo = show;
          break;
        }
      }

      setShowAtual(atual);
      setProximoShow(proximo);
    };

    atualizarProgramacao();

    const intervalo = setInterval(
      atualizarProgramacao,
      1000
    );

    return () => clearInterval(intervalo);
  }, []);

    const formatarHora = (data: string) => {
    return new Date(data).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <section
      className="
      relative
      py-24
      px-6
      bg-[#090012]
      overflow-hidden
      "
    >
      {/* Luz de fundo */}
      <div
        className="
        absolute
        inset-0
        bg-gradient-to-b
        from-[#14D9F5]/5
        via-transparent
        to-[#FF3CA8]/5
        "
      />

      <div
        className="
        relative
        max-w-5xl
        mx-auto
        "
      >
        <Reveal>
          <div
            className="
            rounded-[40px]
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            p-8
            md:p-12
            text-center
            "
          >
            {/* ==========================
                ANTES DO EVENTO
            ========================== */}

            {!eventoIniciado && (
              <>
                <p
                  className="
                  uppercase
                  tracking-[.45em]
                  text-[#14D9F5]
                  text-xs
                  font-black
                  "
                >
                  EM BREVE
                </p>

                <h2
                  className="
                  cv-title
                  mt-4
                  text-5xl
                  md:text-7xl
                  text-[#FFE51A]
                  "
                >
                  A COPA VELA
                  <br />
                  ESTÁ CHEGANDO
                </h2>

                <p
                  className="
                  mt-6
                  text-white/70
                  text-lg
                  "
                >
                  A programação começa em breve.
                </p>
              </>
            )}

            {/* ==========================
                ACONTECENDO AGORA
            ========================== */}

            {showAtual && (
              <>
                <p
                  className="
                  uppercase
                  tracking-[.45em]
                  text-red-500
                  text-xs
                  font-black
                  animate-pulse
                  "
                >
                  🔴 ACONTECENDO AGORA
                </p>

                <h2
                  className="
                  cv-title
                  mt-5
                  text-5xl
                  md:text-8xl
                  text-[#FFE51A]
                  "
                >
                  {showAtual.artista}
                </h2>

                <p
                  className="
                  mt-5
                  text-[#14D9F5]
                  uppercase
                  font-bold
                  text-xl
                  "
                >
                  {showAtual.palco}
                </p>

                <p
                  className="
                  mt-2
                  text-4xl
                  font-black
                  text-white
                  "
                >
                  {formatarHora(showAtual.inicio)}
                </p>
              </>
            )}

            {/* ==========================
                PRÓXIMA ATRAÇÃO
            ========================== */}

            {!showAtual &&
              eventoIniciado &&
              !eventoEncerrado &&
              proximoShow && (
                <>
                  <p
                    className="
                    uppercase
                    tracking-[.45em]
                    text-[#A8F21D]
                    text-xs
                    font-black
                    "
                  >
                    PRÓXIMA ATRAÇÃO
                  </p>

                  <h2
                    className="
                    cv-title
                    mt-5
                    text-5xl
                    md:text-8xl
                    text-[#FFE51A]
                    "
                  >
                    {proximoShow.artista}
                  </h2>

                  <p
                    className="
                    mt-5
                    text-[#14D9F5]
                    uppercase
                    font-bold
                    text-xl
                    "
                  >
                    {proximoShow.palco}
                  </p>

                  <p
                    className="
                    mt-2
                    text-4xl
                    font-black
                    text-white
                    "
                  >
                    {formatarHora(proximoShow.inicio)}
                  </p>
                </>
              )}

            {/* ==========================
                EVENTO ENCERRADO
            ========================== */}

            {eventoEncerrado && (
              <>
                <p
                  className="
                  uppercase
                  tracking-[.45em]
                  text-[#FF3CA8]
                  text-xs
                  font-black
                  "
                >
                  ATÉ 2027
                </p>

                <h2
                  className="
                  cv-title
                  mt-5
                  text-5xl
                  md:text-8xl
                  text-[#FFE51A]
                  "
                >
                  OBRIGADO
                </h2>

                <p
                  className="
                  mt-6
                  text-white/70
                  text-lg
                  "
                >
                  A Copa Vela 2026 chegou ao fim.
                  <br />
                  Nos vemos na próxima edição.
                </p>
              </>
            )}

            {/* Próximo show quando houver um show acontecendo */}
            {showAtual && proximoShow && (
              <div
                className="
                mt-12
                border-t
                border-white/10
                pt-8
                "
              >
                <p
                  className="
                  uppercase
                  text-white/50
                  tracking-[.35em]
                  text-xs
                  "
                >
                  PRÓXIMA ATRAÇÃO
                </p>

                <h3
                  className="
                  mt-3
                  text-3xl
                  font-black
                  text-[#14D9F5]
                  "
                >
                  {proximoShow.artista}
                </h3>

                <p
                  className="
                  mt-2
                  text-white/70
                  "
                >
                  {formatarHora(proximoShow.inicio)}
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}