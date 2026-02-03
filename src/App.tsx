"use client";
import { useState } from "react";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "Não",
      "Tens a certeza?",
      "E se eu pedir com jeitinho? 😌",
      "Por favorzinho…",
      "Com chocolate por cima 🍫",
      "POR FAVOR, AMOR 😭",
      "Mas eu fiz tudo direitinho 🥺",
      "O meu coração não aguenta",
      "Ok… morri 😵",
      "Agora estás a falar com o meu fantasma 👻",
      "Vá lá, amor 💞",
      ":((((",
      "POR FAVORRR",
      "Estou emocionalmente destruído",
      "Não 😔",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

 return (
<div className="-mt-16 flex h-screen flex-col items-center justify-center px-4 text-center
  bg-pink-50">


    {/* Badge fixo (aparece sempre) */}
    <div className="mb-4 rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700 shadow">
      💖 De Petrolino Santo para Raquel Quembo
    </div>

    {yesPressed ? (
      <>
        <img
          src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
          alt="Abraço fofo"
          className="mb-2"
        />

        <div className="my-4 text-4xl font-bold">
          Ebaaa! 💖
          <br />
          Então é um encontro 😌
        </div>

        <p className="text-lg text-gray-700">
          És minha escolha, todos os dias.
        </p>
      </>
    ) : (
      <>
        <img
          className="h-[200px] mb-2"
          src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif"
          alt="Urso com rosas"
        />

        <h1 className="my-4 text-4xl">
          Estava aqui a pensar… vejo-te hoje? 💘
        </h1>

        <div className="flex items-center justify-center">
          <button
            className="mr-4 rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
            style={{ fontSize: yesButtonSize }}
            onClick={() => setYesPressed(true)}
          >
            Claro 💚
          </button>

          <button
            onClick={handleNoClick}
            className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
          >
            {noCount === 0 ? "Não 🙈" : getNoButtonText()}
          </button>
        </div>
      </>
    )}
  </div>
);

}
