<script setup lang="ts">
import type { Evento } from '~/types/evento'

const IMAGEN_PLACEHOLDER = '/imag/placeholderUSM.webp'

const { data: eventos } = await useFetch<Evento[]>('/api/eventos')
const destacados = computed(() => (eventos.value ?? []).slice(0, 4))

function formatFecha(f: string) {
  return new Date(f).toLocaleDateString('es-CL', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  })
}
</script>

<template>
  <div class="bg-indigo-300 min-h-screen">
    <h1 class="text-3xl font-bold text-center mt-6 uppercase tracking-wide">USM Events</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">

      <!-- Columna izquierda, mini-cards de eventos -->
      <div class="flex flex-col gap-6 order-2 lg:order-1">
        <div class="grid grid-cols-2 gap-4">
          <template v-if="destacados.length > 0">
            <NuxtLink
              v-for="ev in destacados"
              :key="ev.id"
              to="/eventos"
              class="bg-white p-2 border hover:shadow-lg transition"
            >
              <img
                :src="ev.imagen || IMAGEN_PLACEHOLDER"
                :alt="ev.titulo"
                class="h-36 w-full object-cover"
              >
              <p class="mt-2 text-center text-sm">{{ ev.titulo }}</p>
            </NuxtLink>
          </template>
        </div>

        <div class="bg-blue-100 p-4 border">
          <h2 class="font-bold mb-4">Proximos eventos</h2>
          <div class="grid grid-cols-2 gap-4">
            <p
              v-for="ev in destacados"
              :key="ev.id"
              class="bg-gray-100 p-2 text-sm"
            >
              {{ ev.titulo }} — {{ formatFecha(ev.fecha) }}
            </p>
            <p v-if="destacados.length === 0" class="bg-gray-100 p-2 text-sm col-span-2">
              No hay eventos disponibles aun.
            </p>
          </div>
        </div>
      </div>

      <!-- Columna derecha, hero con descripción -->
      <div class="flex flex-col gap-4 order-1 lg:order-2">
        <div class="bg-white border p-4">
          <img src="/imag/usmR.jpg" alt="USM" class="h-64 w-full object-cover mt-4">
        </div>
        <div class="bg-white border p-4">
          <div class="w-full h-40 p-4 border rounded-lg bg-gray-100">
            <p class="mb-2 font-semibold">Bienvenido a USM Events</p>
            <p class="mb-2 text-sm">Explora los eventos universitarios, inscríbete y no te pierdas ninguna actividad.</p>
            <p class="text-sm">
              Visita
              <NuxtLink to="/eventos" class="text-emerald-700 font-bold underline">Eventos</NuxtLink>
              para ver el listado completo e inscribirte.
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>
