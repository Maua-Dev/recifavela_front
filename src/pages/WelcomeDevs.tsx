import { MdOutlineDarkMode } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function WelcomeDevs() {

  const text = "<h1>Hello, World!</h1>"

  const navigate = useNavigate()
  const test = () => navigate("/test-rrd")

  return (
    <main className="bg-gray-900 text-white flex flex-col w-full min-h-screen justify-center items-center gap-8 px-4 py-8 select-none">
      <section className="flex flex-col gap-3 items-center text-center max-w-5xl">
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold wrap-break-word">
          RECIFAVELA
        </h1>

        <p className="text-base sm:text-lg md:text-xl max-w-2xl">
          Bem vindos ao projeto do Recifavela e boa sorte no desenvolvimento!
        </p>
      </section>

      <section className="flex gap-2 items-center text-red-500 ">
        <MdOutlineDarkMode />
        <p className="text-sm sm:text-base md:text-lg text-center max-w-full wrap-break-word">
          Viva o {text} e o modo dark!
        </p>
        <MdOutlineDarkMode />
      </section>


      <button onClick={test} className="bg-red-600 px-6 py-2 rounded-lg hover:cursor-pointer hover:bg-red-800 hover:scale-110 transition-all duration-200">
        Teste react-router-dom
      </button>
    </main>
  )
}
