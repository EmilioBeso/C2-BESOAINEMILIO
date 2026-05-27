import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { titulo, fecha, lugar, imagen, valor } = body

  if (!titulo || !fecha || !lugar || !valor) {
    throw createError({ statusCode: 400, message: 'Faltan campos requeridos' })
  }

  const fechaIngresada = new Date(fecha)
  const hoy = new Date()
  if (fechaIngresada < hoy) {
    throw createError({ statusCode: 400, message: 'La fecha no puede ser una que ya paso' })
  }

  return prisma.evento.create({
    data: {
      titulo,
      fecha: new Date(fecha),
      lugar,
      imagen: imagen ?? '',
      valor: Number(valor),
    },
  })
})
