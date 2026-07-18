<template>
  <section class="rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm">
    <p class="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Vue Component</p>
    <h2 class="mt-2 text-2xl font-bold text-emerald-950">Interactive Counter</h2>
    <p class="mt-2 text-sm text-emerald-800/80">This component is rendered with Vue inside an Astro page.</p>

    <div class="mt-5 flex items-center gap-3">
      <button
        type="button"
        @click="count--"
        class="rounded-lg border border-emerald-300 bg-white px-4 py-2 text-sm font-medium text-emerald-900 transition hover:bg-emerald-100"
      >
        Decrease
      </button>

      <span class="min-w-12 text-center text-lg font-semibold text-emerald-950">{{ count }}</span>

      <button
        type="button"
        @click="count++"
        class="rounded-lg border border-emerald-600 bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
      >
        Increase
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);
</script>
