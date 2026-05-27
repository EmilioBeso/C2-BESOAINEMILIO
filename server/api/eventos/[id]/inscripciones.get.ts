import { prisma } from '../../../utils/prisma'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  if (!id) throw createError({ statusCode: 400, message: 'ID inválido' })

  return prisma.inscripcion.findMany({
    where: { eventoId: id },
    orderBy: { id: 'asc' },
  })
})
