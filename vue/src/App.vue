<script setup lang="ts">
import Calculator from "./components/Calculator.vue";
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
import Intro from "./components/Intro.vue";
import Rule from "./components/Rule.vue";
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <Header />
    <main id="conteudo" class="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 sm:px-6">
      <div class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-12">
        <Intro />
        <div class="lg:-mt-24">
          <Calculator />
        </div>
      </div>
      <Rule />
    </main>
    <Footer />
  </div>
</template>
