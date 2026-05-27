import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { nombre, email, eventoId } = body

  if (!nombre || !email || !eventoId) {
    throw createError({ statusCode: 400, message: 'Faltan campos requeridos' })
  }

  return prisma.inscripcion.create({
    data: {
      nombre,
      email,
      eventoId: Number(eventoId),
    },
  })
})
