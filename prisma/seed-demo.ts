import { prisma } from '../src/lib/prisma'

const groupId = 'final-demo'
const participants = [
  { id: 'final-demo-alex', name: 'Alex' },
  { id: 'final-demo-jamie', name: 'Jamie' },
  { id: 'final-demo-taylor', name: 'Taylor' },
]

const expenses = [
  {
    id: 'final-demo-dinner',
    title: 'Welcome dinner',
    expenseDate: new Date('2026-12-01T00:00:00.000Z'),
    amount: 9600,
    paidById: participants[0].id,
    paidForIds: participants.map(({ id }) => id),
  },
  {
    id: 'final-demo-groceries',
    title: 'Weekend groceries',
    expenseDate: new Date('2026-12-02T00:00:00.000Z'),
    amount: 4200,
    paidById: participants[1].id,
    paidForIds: participants.map(({ id }) => id),
  },
]

const comments = [
  {
    id: 'final-demo-comment-dinner-1',
    expenseId: expenses[0].id,
    participantId: participants[1].id,
    content: 'Thanks for organizing dinner!',
  },
  {
    id: 'final-demo-comment-dinner-2',
    expenseId: expenses[0].id,
    participantId: participants[2].id,
    content: 'I can share the receipt if needed.',
  },
  {
    id: 'final-demo-comment-groceries',
    expenseId: expenses[1].id,
    participantId: participants[0].id,
    content: 'The groceries included breakfast for everyone.',
  },
]

async function seedDemo() {
  await prisma.group.upsert({
    where: { id: groupId },
    create: { id: groupId, name: 'Final Demo', currency: '$' },
    update: { name: 'Final Demo', currency: '$' },
  })

  for (const participant of participants) {
    await prisma.participant.upsert({
      where: { id: participant.id },
      create: { ...participant, groupId },
      update: { ...participant, groupId },
    })
  }

  for (const expense of expenses) {
    const { paidForIds, ...expenseData } = expense
    await prisma.expense.upsert({
      where: { id: expense.id },
      create: {
        ...expenseData,
        groupId,
        categoryId: 0,
        splitMode: 'EVENLY',
        isReimbursement: false,
        paidFor: {
          createMany: {
            data: paidForIds.map((participantId) => ({ participantId })),
          },
        },
      },
      update: {
        ...expenseData,
        groupId,
        categoryId: 0,
        splitMode: 'EVENLY',
        isReimbursement: false,
      },
    })
  }

  for (const comment of comments) {
    await prisma.expenseComment.upsert({
      where: { id: comment.id },
      create: comment,
      update: comment,
    })
  }
}

seedDemo()
  .catch((error: unknown) => {
    console.error('Failed to seed demo data:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
