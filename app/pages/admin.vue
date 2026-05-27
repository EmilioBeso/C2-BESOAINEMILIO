<script setup lang="ts">
import type { Evento } from '~/types/evento'
import type { Inscripcion } from '~/types/inscripcion'

const { data: eventos, refresh: refreshEventos } = await useFetch<Evento[]>('/api/eventos')

// para agregar evento
const formEvento = ref({
  titulo: '',
  fecha: '',
  lugar: '',
  imagen: '',
  valor: '',
})
const mensajeEvento = ref('')
const errorEvento = ref('')
const cargandoEvento = ref(false)

async function agregarEvento() {
  errorEvento.value = ''
  mensajeEvento.value = ''
  const { titulo, fecha, lugar, valor } = formEvento.value
  if (!titulo || !fecha || !lugar || !valor) {
    errorEvento.value = 'Completa todos los campos requeridos (*).'
    return
  }

  const fechaIngresada = new Date(fecha)
  const hoy = new Date()
  if (fechaIngresada < hoy) {
    errorEvento.value = 'La fecha del evento no puede ser una que ya paso.'
    return
  }

  cargandoEvento.value = true
  try {
    await $fetch('/api/eventos', {
      method: 'POST',
      body: {
        titulo,
        fecha,
        lugar,
        imagen: formEvento.value.imagen,
        valor: Number(valor),
      },
    })
    mensajeEvento.value = 'Evento agregado correctamente'
    formEvento.value = { titulo: '', fecha: '', lugar: '', imagen: '', valor: '' }
    await refreshEventos()
  } catch {
    errorEvento.value = 'Error agregando el evento. Intenta nuevamente con datos validos.'
  } finally {
    cargandoEvento.value = false
  }
}

// inscripciones panel
const eventoActivo = ref<Evento | null>(null)
const inscripciones = ref<Inscripcion[]>([])
const cargandoInscripciones = ref(false)

async function verInscritos(ev: Evento) {
  eventoActivo.value = ev
  cargandoInscripciones.value = true
  try {
    inscripciones.value = await $fetch<Inscripcion[]>(`/api/eventos/${ev.id}/inscripciones`)
  } finally {
    cargandoInscripciones.value = false
  }
}

async function eliminarInscripcion(id: number) {
  if (!confirm('Estas seguro que quieres eliminar esta inscripción?')) return
  await $fetch(`/api/inscripciones/${id}`, { method: 'DELETE' })
  await refreshEventos()
  if (eventoActivo.value) await verInscritos(eventoActivo.value)
}

function formatFecha(f: string) {
  const d = new Date(f)
  return (
    d.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
    ' - ' +
    d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })
  )
}
</script>

<template>
  <div class="bg-pink-200 min-h-screen">
    <h1 class="text-2xl font-bold mt-6 ml-6">Panel de Administracion</h1>

    <div class="p-6 flex flex-col gap-6">

      <!-- Sección: Agregar evento -->
      <div class="bg-white border p-4">
        <h2 class="font-bold text-lg mb-4">Agregar Evento</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            v-model="formEvento.titulo"
            type="text"
            placeholder="Título del evento"
            class="border px-3 py-2 rounded-lg sm:col-span-2 focus:outline-none focus:border-emerald-400"
          >
          <input
            v-model="formEvento.fecha"
            type="datetime-local"
            class="border px-3 py-2 rounded-lg focus:outline-none focus:border-emerald-400"
          >
          <input
            v-model="formEvento.lugar"
            type="text"
            placeholder="Lugar"
            class="border px-3 py-2 rounded-lg focus:outline-none focus:border-emerald-400"
          >
          <input
            v-model="formEvento.imagen"
            type="text"
            placeholder="URL de imagen (ej: /imag/folclorUSM.jpg)"
            class="border px-3 py-2 rounded-lg focus:outline-none focus:border-emerald-400"
          >
          <input
            v-model="formEvento.valor"
            type="number"
            placeholder="Valor en pesos ($)"
            class="border px-3 py-2 rounded-lg focus:outline-none focus:border-emerald-400"
          >
        </div>
        <p v-if="errorEvento" class="text-red-500 text-sm mt-2">{{ errorEvento }}</p>
        <p v-if="mensajeEvento" class="text-emerald-600 text-sm mt-2 font-medium">{{ mensajeEvento }}</p>
        <div class="flex justify-end mt-3">
          <button
            @click="agregarEvento"
            :disabled="cargandoEvento"
            class="px-6 py-2 bg-emerald-200 rounded-lg border border-black font-bold hover:bg-emerald-300 transition disabled:opacity-50"
          >
            {{ cargandoEvento ? 'Guardando...' : 'Agregar Evento' }}
          </button>
        </div>
      </div>

      <!-- Sección: Lista de eventos + inscritos -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <!-- Lista de eventos -->
        <div class="bg-white border p-4">
          <h2 class="font-bold text-lg mb-3">Eventos registrados</h2>
          <div v-if="!eventos || eventos.length === 0" class="text-gray-500 text-sm">
            No hay eventos aun. Agrega uno desde el formulario.
          </div>
          <div v-else class="flex flex-col gap-2">
            <div
              v-for="ev in eventos"
              :key="ev.id"
              class="flex items-center justify-between bg-gray-100 border p-2"
            >
              <div class="flex-1 mr-2">
                <p class="font-medium text-sm">{{ ev.titulo }}</p>
                <p class="text-xs text-gray-500">{{ formatFecha(ev.fecha) }}</p>
                <p class="text-xs text-gray-500">{{ ev.lugar }}</p>
                <p class="text-xs text-gray-500 font-medium">
                  Inscritos: {{ ev._count.inscripciones }}
                </p>
              </div>
              <button
                @click="verInscritos(ev)"
                :class="eventoActivo?.id === ev.id
                  ? 'px-3 py-1 bg-emerald-200 border border-black rounded-lg text-xs font-bold'
                  : 'px-3 py-1 bg-gray-200 border border-black rounded-lg text-xs font-bold hover:bg-gray-300 transition'"
              >
                Ver inscritos
              </button>
            </div>
          </div>
        </div>

        <!-- Panel de inscritos -->
        <div class="bg-white border p-4">
          <h2 class="font-bold text-lg mb-3">
            <template v-if="eventoActivo">
              Inscritos: <span class="text-emerald-700">{{ eventoActivo.titulo }}</span>
            </template>
            <template v-else>
              Inscritos
            </template>
          </h2>

          <div v-if="!eventoActivo" class="text-gray-500 text-sm">
            Selecciona un evento de la lista para ver sus personas inscritas.
          </div>
          <div v-else-if="cargandoInscripciones" class="text-gray-500 text-sm">
            Cargando inscritos....
          </div>
          <div v-else-if="inscripciones.length === 0" class="text-gray-500 text-sm">
            No hay personas inscritas en este evento todavia.
          </div>
          <div v-else class="flex flex-col gap-2">
            <div
              v-for="insc in inscripciones"
              :key="insc.id"
              class="flex items-center justify-between bg-gray-100 border p-2"
            >
              <div>
                <p class="font-medium text-sm">{{ insc.nombre }}</p>
                <p class="text-xs text-gray-500">{{ insc.email }}</p>
              </div>
              <button
                @click="eliminarInscripcion(insc.id)"
                class="px-3 py-1 bg-red-100 border border-red-400 rounded-lg text-xs font-bold hover:bg-red-200 transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
