import { createExpenseComment } from '@/lib/api'
import { expenseCommentSchema } from '@/lib/schemas'
import { baseProcedure } from '@/trpc/init'
import { TRPCError } from '@trpc/server'
import { z } from 'zod'

export const createExpenseCommentProcedure = baseProcedure
  .input(
    z.object({
      groupId: z.string().min(1),
      expenseId: z.string().min(1),
      participantId: z.string().optional(),
      content: expenseCommentSchema,
    }),
  )
  .mutation(
    async ({ input: { groupId, expenseId, participantId, content } }) => {
      const comment = await createExpenseComment(
        groupId,
        expenseId,
        content,
        participantId,
      )
      if (!comment) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: 'Expense not found in group',
        })
      }
      return { comment }
    },
  )
