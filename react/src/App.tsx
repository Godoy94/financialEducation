import { Calculator } from "./components/Calculator";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Intro } from "./components/Intro";
import { Rule } from "./components/Rule";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-12">
          <Intro />
          <div className="lg:-mt-24">
            <Calculator />
          </div>
        </div>
        <Rule />
      </main>
      <Footer />
    </div>
  );
}
