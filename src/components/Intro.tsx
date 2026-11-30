export function Intro() {
  return (
    <section id="topo" aria-labelledby="titulo" className="pt-8 lg:pt-10">
      <p className="text-sm font-semibold tracking-[0.16em] text-gold uppercase">
        Exercício de interface
      </p>
      <h1
        id="titulo"
        className="mt-3 max-w-xl font-display text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-5xl"
      >
        Cálculo de educação financeira
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-ink">
        Desenvolvido apenas para fins de aprendizado em desenvolvimento WEB
      </p>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-pretty text-muted">
        Foram utilizadas nessa aplicação, HTML5, CSS3/BOOTSTRAP 4 e JavaScript Puro. A
        interface atual mantém o mesmo cálculo e foi reescrita com React, TypeScript e
        Tailwind CSS.
      </p>
    </section>
  );
}
