<script setup lang="ts">
import type { Evento } from '~/types/evento'

const IMAGEN_PLACEHOLDER = '/imag/placeholderUSM.webp'

const { data: eventos, refresh } = await useFetch<Evento[]>('/api/eventos')

// Estado modal inscripción
const modalAbierto = ref(false)
const eventoSeleccionado = ref<Evento | null>(null)
const form = ref({ nombre: '', email: '' })
const mensajeExito = ref('')
const mensajeError = ref('')
const cargando = ref(false)

function abrirModal(ev: Evento) {
  eventoSeleccionado.value = ev
  form.value = { nombre: '', email: '' }
  mensajeExito.value = ''
  mensajeError.value = ''
  modalAbierto.value = true
}

function cerrarModal() {
  modalAbierto.value = false
  eventoSeleccionado.value = null
}

async function inscribirse() {
  mensajeError.value = ''
  mensajeExito.value = ''
  if (!form.value.nombre.trim() || !form.value.email.trim()) {
    mensajeError.value = 'Debe de completar los campos requeridos.'
    return
  }
  cargando.value = true
  try {
    await $fetch('/api/inscripciones', {
      method: 'POST',
      body: {
        nombre: form.value.nombre,
        email: form.value.email,
        eventoId: eventoSeleccionado.value?.id,
      },
    })
    mensajeExito.value = 'Inscripcion exitosa'
    await refresh()
    setTimeout(() => cerrarModal(), 1800)
  } catch {
    mensajeError.value = 'Ocurrio un error. Intenta nuevamente.'
  } finally {
    cargando.value = false
  }
}

function formatFecha(f: string) {
  const d = new Date(f)
  return (
    d.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
    ' - ' +
    d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })
  )
}

function formatValor(v: number) {
  return '$' + v.toLocaleString('es-CL')
}
</script>

<template>
  <div class="bg-amber-100 min-h-screen">
    <h1 class="text-3xl font-bold text-center mt-6">Eventos</h1>

    <div class="p-6">
      <div
        v-if="!eventos || eventos.length === 0"
        class="text-center text-gray-500 py-16 text-sm"
      >
        No hay eventos disponibles. El personal administrativo puede agregarlos desde
        <NuxtLink to="/admin" class="text-emerald-700 font-bold underline">Admin</NuxtLink>.
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div
          v-for="ev in eventos"
          :key="ev.id"
          class="bg-white rounded-xl shadow p-3 hover:shadow-lg transition flex flex-col"
        >
          <img
            :src="ev.imagen || IMAGEN_PLACEHOLDER"
            :alt="ev.titulo"
            class="h-40 w-full object-cover rounded-lg"
          >
          <div class="mt-3 flex flex-col gap-1 flex-1">
            <p class="mt-1 text-center font-medium">{{ ev.titulo }}</p>
            <p class="text-gray-500 text-xs">Dia/hora: {{ formatFecha(ev.fecha) }}</p>
            <p class="text-gray-500 text-xs">Lugar: {{ ev.lugar }}</p>
            <p class="text-gray-500 text-xs">Costo: {{ formatValor(ev.valor) }}</p>
            <p class="text-gray-500 text-xs">Inscritos: {{ ev._count.inscripciones }}</p>
          </div>
          <button
            @click="abrirModal(ev)"
            class="mt-3 w-full px-3 py-1.5 bg-emerald-200 rounded-lg border border-black font-bold text-sm hover:bg-emerald-300 transition"
          >
            Inscribirse
          </button>
        </div>
      </div>
    </div>

    <!-- inscripcion -->
    <div
      v-if="modalAbierto"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      @click.self="cerrarModal"
    >
      <div class="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <h2 class="font-bold text-lg mb-1">Inscribirse al evento</h2>
        <p class="text-gray-500 text-sm mb-4">{{ eventoSeleccionado?.titulo }}</p>

        <div class="flex flex-col gap-3">
          <input
            v-model="form.nombre"
            type="text"
            placeholder="Nombre completo"
            class="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:border-emerald-400"
          >
          <input
            v-model="form.email"
            type="email"
            placeholder="Correo electrónico"
            class="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:border-emerald-400"
          >

          <p v-if="mensajeError" class="text-red-500 text-sm">{{ mensajeError }}</p>
          <p v-if="mensajeExito" class="text-emerald-600 font-medium text-sm">{{ mensajeExito }}</p>

          <div class="flex gap-2 justify-end mt-1">
            <button
              @click="cerrarModal"
              class="px-4 py-2 bg-gray-200 rounded-lg border border-black font-bold text-sm hover:bg-gray-300 transition"
            >
              Cancelar
            </button>
            <button
              @click="inscribirse"
              :disabled="cargando"
              class="px-4 py-2 bg-emerald-200 rounded-lg border border-black font-bold text-sm hover:bg-emerald-300 transition disabled:opacity-50"
            >
              {{ cargando ? 'Enviando...' : 'Confirmar' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
