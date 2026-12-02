<script setup lang="ts">
import { SALARY_MULTIPLIER } from "../lib/salary";
</script>

<template>
  <section
    aria-labelledby="regra-titulo"
    class="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center"
  >
    <img
      src="/money.svg"
      alt=""
      width="88"
      height="88"
      class="h-20 w-20 rounded-md border border-line bg-card p-2"
    />
    <div>
      <h2 id="regra-titulo" class="font-display text-2xl font-semibold tracking-tight">
        A regra usada aqui
      </h2>
      <p class="mt-2 max-w-2xl leading-relaxed text-muted">
        O salário mensal sugerido é o custo fixo mensal multiplicado por {{ SALARY_MULTIPLIER }}. Se
        o nome ficar em branco, a saudação usa Visitante. Se o custo ficar vazio ou não for um
        número, o cálculo usa zero. Depois de calcular, os campos são esvaziados e Limpar apaga
        também o resultado, como um recarregamento da página.
      </p>
    </div>
  </section>
</template>
