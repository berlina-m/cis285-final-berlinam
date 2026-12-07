'use client'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useActiveUser } from '@/lib/hooks'
import { EXPENSE_COMMENT_MAX, expenseCommentSchema } from '@/lib/schemas'
import { trpc } from '@/trpc/client'
import { useLocale, useTranslations } from 'next-intl'
import { FormEvent, useState } from 'react'

export function ExpenseComments({
  groupId,
  expenseId,
  participants,
}: {
  groupId: string
  expenseId: string
  participants: { id: string; name: string }[]
}) {
  const t = useTranslations('ExpenseComments')
  const locale = useLocale()
  const activeUser = useActiveUser(groupId)
  const [content, setContent] = useState('')
  const [validationError, setValidationError] = useState<string>()
  const [submitError, setSubmitError] = useState(false)
  const utils = trpc.useUtils()
  const commentsQuery = trpc.groups.expenses.comments.list.useQuery({
    groupId,
    expenseId,
  })
  const createComment = trpc.groups.expenses.comments.create.useMutation()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsedContent = expenseCommentSchema.safeParse(content)
    if (!parsedContent.success) {
      setValidationError(t(parsedContent.error.issues[0].message))
      return
    }

    setValidationError(undefined)
    setSubmitError(false)
    try {
      await createComment.mutateAsync({
        groupId,
        expenseId,
        participantId:
          activeUser &&
          activeUser !== 'None' &&
          participants.some((participant) => participant.id === activeUser)
            ? activeUser
            : undefined,
        content: parsedContent.data,
      })
      setContent('')
      await utils.groups.expenses.comments.list.invalidate({
        groupId,
        expenseId,
      })
    } catch {
      setSubmitError(true)
    }
  }

  return (
    <section
      className="mt-8 space-y-4"
      aria-labelledby="expense-comments-title"
    >
      <h2 id="expense-comments-title" className="text-xl font-semibold">
        {t('title')}
      </h2>
      {commentsQuery.isError ? (
        <p role="alert" className="text-sm text-destructive">
          {t('loadError')}
        </p>
      ) : !commentsQuery.data ? (
        <p className="text-sm text-muted-foreground">{t('loading')}</p>
      ) : commentsQuery.data.comments.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t('empty')}</p>
      ) : (
        <ol className="space-y-3">
          {commentsQuery.data.comments.map((comment) => (
            <li key={comment.id} className="rounded-md border p-3">
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted-foreground">
                <span>
                  {comment.participant?.name ??
                    participants.find(
                      (participant) => participant.id === comment.participantId,
                    )?.name ??
                    t('anonymous')}
                </span>
                <time dateTime={comment.createdAt.toISOString()}>
                  {new Intl.DateTimeFormat(locale, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  }).format(comment.createdAt)}
                </time>
              </div>
              <p className="whitespace-pre-wrap break-words">
                {comment.content}
              </p>
            </li>
          ))}
        </ol>
      )}
      <form className="space-y-3" onSubmit={submit}>
        <label className="sr-only" htmlFor="expense-comment-content">
          {t('label')}
        </label>
        <Textarea
          id="expense-comment-content"
          value={content}
          maxLength={EXPENSE_COMMENT_MAX}
          onChange={(event) => {
            setContent(event.target.value)
            setValidationError(undefined)
          }}
          placeholder={t('placeholder')}
          aria-invalid={Boolean(validationError)}
          aria-describedby={
            validationError ? 'expense-comment-error' : undefined
          }
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-muted-foreground">
            {t('characterCount', {
              count: content.length,
              max: EXPENSE_COMMENT_MAX,
            })}
          </span>
          <Button type="submit" disabled={createComment.isPending}>
            {createComment.isPending ? t('submitting') : t('submit')}
          </Button>
        </div>
        {validationError && (
          <p
            id="expense-comment-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {validationError}
          </p>
        )}
        {submitError && (
          <p role="alert" className="text-sm text-destructive">
            {t('submitError')}
          </p>
        )}
      </form>
    </section>
  )
}
