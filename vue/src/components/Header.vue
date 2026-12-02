<script setup lang="ts">
import { SALARY_MULTIPLIER } from "../lib/salary";
</script>

<template>
  <header class="bg-pine-deep text-paper">
    <div class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:pb-32">
      <a
        href="#topo"
        class="flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
      >
        <img src="/porquinho.svg" alt="" width="48" height="48" class="h-11 w-11 shrink-0" />
        <span>
          <span class="block font-display text-lg leading-none font-semibold tracking-tight sm:text-xl">
            Educação Financeira
          </span>
          <span class="mt-1 block text-sm text-paper/75">aprendizado em desenvolvimento web</span>
        </span>
      </a>
      <p class="hidden text-right text-sm leading-snug text-paper/80 sm:block">
        salário sugerido
        <span class="mt-1 block font-display text-base text-paper">
          custo fixo × {{ SALARY_MULTIPLIER }}
        </span>
      </p>
    </div>
  </header>
</template>
