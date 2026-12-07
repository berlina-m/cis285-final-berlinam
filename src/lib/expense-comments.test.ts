import { createExpenseComment, getExpenseComments } from './api'
import { prisma } from './prisma'

jest.mock('./prisma', () => ({
  prisma: {
    expense: { findFirst: jest.fn() },
    expenseComment: { create: jest.fn(), findMany: jest.fn() },
    participant: { findFirst: jest.fn() },
  },
}))

jest.mock('./random', () => ({ randomId: () => 'comment-id' }))

describe('expense comments API', () => {
  beforeEach(() => jest.clearAllMocks())

  it('lists comments only after confirming the expense belongs to the group', async () => {
    jest
      .mocked(prisma.expense.findFirst)
      .mockResolvedValue({ id: 'expense-1' } as never)
    jest.mocked(prisma.expenseComment.findMany).mockResolvedValue([] as never)

    await getExpenseComments('group-1', 'expense-1')

    expect(prisma.expense.findFirst).toHaveBeenCalledWith({
      where: { id: 'expense-1', groupId: 'group-1' },
      select: { id: true },
    })
    expect(prisma.expenseComment.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { expenseId: 'expense-1' } }),
    )
  })

  it('does not list comments for an expense outside the requested group', async () => {
    jest.mocked(prisma.expense.findFirst).mockResolvedValue(null)

    await expect(getExpenseComments('group-1', 'expense-2')).resolves.toBeNull()
    expect(prisma.expenseComment.findMany).not.toHaveBeenCalled()
  })

  it('creates a comment for a valid group participant', async () => {
    jest
      .mocked(prisma.expense.findFirst)
      .mockResolvedValue({ id: 'expense-1' } as never)
    jest
      .mocked(prisma.participant.findFirst)
      .mockResolvedValue({ id: 'person-1' } as never)
    jest.mocked(prisma.expenseComment.create).mockResolvedValue({
      id: 'comment-id',
      content: 'Nice dinner',
    } as never)

    await createExpenseComment(
      'group-1',
      'expense-1',
      'Nice dinner',
      'person-1',
    )

    expect(prisma.participant.findFirst).toHaveBeenCalledWith({
      where: { id: 'person-1', groupId: 'group-1' },
      select: { id: true },
    })
    expect(prisma.expenseComment.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          id: 'comment-id',
          expenseId: 'expense-1',
          participantId: 'person-1',
          content: 'Nice dinner',
        },
      }),
    )
  })

  it('rejects a participant who does not belong to the requested group', async () => {
    jest
      .mocked(prisma.expense.findFirst)
      .mockResolvedValue({ id: 'expense-1' } as never)
    jest.mocked(prisma.participant.findFirst).mockResolvedValue(null)

    await expect(
      createExpenseComment('group-1', 'expense-1', 'Nice dinner', 'person-2'),
    ).rejects.toThrow('Invalid participant ID: person-2')
    expect(prisma.expenseComment.create).not.toHaveBeenCalled()
  })
})
