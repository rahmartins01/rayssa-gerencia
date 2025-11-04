import { useEffect, useState } from "react";
import formatura from "./assets/formatura.jpg";

export default function App() {
  const graduationDate = new Date("2025-12-15T19:00:00");
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const now = new Date();
    const difference = graduationDate.getTime() - now.getTime();
    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-b from-blue-100 to-blue-300 text-center py-10">
      {/* Título */}
      <h1 className="text-5xl font-extrabold mb-10 text-blue-900 drop-shadow-lg">
        Contagem Regressiva - Rayssa Martins Farias (Turma de 2025)
      </h1>

      {/* Imagem com contador sobreposto */}
      <div className="relative w-full max-w-5xl flex justify-center">
        <img
          src={formatura}
          alt="Formatura"
          className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
        />

        {/* Contador centralizado */}
        {timeLeft ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 text-white rounded-2xl">
            <div className="flex justify-center space-x-20 text-center">
              <div className="flex flex-col items-center">
                <span className="text-[130px] font-extrabold leading-none mb-5">
                  {timeLeft.days}
                </span>
                <span className="text-4xl uppercase tracking-widest">Dias</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[130px] font-extrabold leading-none mb-5">
                  {timeLeft.hours}
                </span>
                <span className="text-4xl uppercase tracking-widest">Horas</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[130px] font-extrabold leading-none mb-5">
                  {timeLeft.minutes}
                </span>
                <span className="text-4xl uppercase tracking-widest">Minutos</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[130px] font-extrabold leading-none mb-5">
                  {timeLeft.seconds}
                </span>
                <span className="text-4xl uppercase tracking-widest">Segundos</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white text-5xl font-bold rounded-2xl px-8 text-center">
            🎓 Parabéns! Chegou o grande dia da nossa formatura! 🎉
          </div>
        )}
      </div>

      {/* Texto final */}
      <p className="mt-12 text-2xl max-w-xl mx-auto text-blue-900 font-medium">
        Depois da formatura, pretendo viajar com meus amigos e aproveitar as férias!
      </p>
    </div>
  );
}
