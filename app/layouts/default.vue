<script setup lang="ts">
const route = useRoute()

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/eventos', label: 'Eventos' },
  { to: '/admin', label: 'Admin' },
]
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <nav class="flex gap-2 p-3 bg-white border-b border-gray-300">
      <NuxtLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        :class="route.path === link.to
          ? 'px-4 py-2 bg-emerald-200 rounded-lg font-bold border border-black hover:bg-emerald-300 transition'
          : 'px-4 py-2 bg-gray-200 rounded-lg font-bold border border-black hover:bg-gray-300 transition'"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="flex flex-col items-center bg-gray-600 p-4 border-t gap-2 text-center">
      <p class="text-sm text-white">USM Events · Ingeniería Informática TLP</p>
      <img src="/imag/Logo_UTFSM.png" alt="USM" class="hidden lg:block w-20 h-12 object-contain">
    </footer>
  </div>
</template>
