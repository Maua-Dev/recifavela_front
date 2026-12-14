import { useNavigate } from "react-router-dom";

export default function TestRRD() {


  const navigate = useNavigate()
  const goHome = () => navigate("/")

  return (
    <main className="bg-gray-900 text-white flex flex-col w-full min-h-screen justify-center items-center gap-8 px-4 py-8 select-none">
      <section className="flex flex-col gap-3 items-center text-center max-w-5xl">
        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-5xl xl:text-6xl font-bold wrap-break-word">
          React-Router-DOM ta funfando
        </h1>
      </section>

      <button onClick={goHome} className="bg-red-600 px-6 py-2 rounded-lg hover:cursor-pointer hover:bg-red-800 hover:scale-110 transition-all duration-200">
        Voltar pra Home
      </button>
    </main>
  )
}
