Part 2
1. "can you look at the existing split smart system and create a diagram based off of it"
2. "can you create a class diagram of the existing prima models from prisma/schema.primsa"
3. "explain both diagrams and include the appropriate files in both explainations. the first diagram should also include an explanation for the request: 'add an expense' from the react form"
4. # Feature plan: <Expense comments>

## 1. Existing system (Part A)
Architecture: design/final/architecture.puml, explained in one paragraph.
Data model: design/final/data-model.puml, explained in one paragraph.
Request trace: "add an expense" from the React form to the database,
naming the actual files.

## 2. Existing code I will change
The files involved (found with AI),
and one sentence on what each does.

## 3. Requirements
- FR-01 … FR-04: 3–5 functional requirements, each with an acceptance
  criterion (Given / When / Then)
- NFR-01: one nonfunctional requirement (e.g. existing features still work)
- Out of scope: what you will not build

## 4. Design
- Database: new model or field, and the migration name
- API: new or changed tRPC procedure(s) and their input validation
- UI: which page changes (sketch or screenshot)
- Sequence diagram: design/final/sequence.puml (UI -> tRPC -> Prisma)


5. 

a. "You are working in a GitHub Codespace on my copy of Spliit (Next.js, TypeScript,
tRPC, Prisma, PostgreSQL), on the current branch feature/<uniqname>-final.
Do not create branches. Do not commit or push.

Read docs/final/feature-plan.md, then inspect the files it lists.
Implement the feature exactly as planned:
- Follow existing patterns: tRPC procedures in src/trpc/routers, zod validation,
  shadcn/ui components, UI text in messages/en-US.json.
- If the feature needs new data, update prisma/schema.prisma and create the
  migration yourself (npx prisma migrate dev --name <name>). Never edit old migrations.
- Validate input on the server. Do not modify .devcontainer/.
- Write at least 3 Jest unit tests (*.test.ts next to the code) for the new
  logic, run them, and make them pass.
- Add an idempotent script "seed:demo" in package.json that creates a demo group
  with id "final-demo", 3 participants and a few expenses that show the feature.

Then run npm test and npm run check-types, fix any problems you caused, and
report what you changed and the test results. Do not claim a test passed unless
you ran it.

Finally, add a "Test results" table (requirement, test, pass/fail) to
docs/final/feature-plan.md, and list the files I need to commit." \

(ChatGPT's Answer)
b. I’ll use the feature plan as the source of truth and keep the work on the existing branch—no branch creation, commits, or pushes. One important limitation: I can inspect and edit repository files if the GitHub connection permits it, but I can’t run commands inside your live Codespace terminal from this chat. I’ll distinguish any changes I can make from migrations and tests that still need to be run in the Codespace.

I found the repository and confirmed the current branch is:

feature/berlinam-final

I did not create a branch or make any changes.
Important blocker: the feature plan is missing
I tried to read docs/final/feature-plan.md on that branch, but GitHub returned 404 — file not found. Since your instructions say to implement the feature exactly as planned, I shouldn't guess at the requirements or proceed based only on the earlier draft.

I was able to verify some of the project's structure:
- prisma/schema.prisma — PostgreSQL data models.
- src/lib/api.ts — application data-access logic.
- src/lib/schemas.ts — Zod validation schemas.
- src/trpc/routers/groups/expenses/ — expense tRPC procedures.
- messages/en-US.json — English UI text.
- package.json — includes Jest (npm test) and TypeScript checking (npm run check-types).
Why I haven't edited the files
The GitHub file-editing connection available here saves changes by creating commits. That would violate your instruction not to commit. I also cannot execute Prisma migrations or run Jest inside your live Codespace terminal.
What I need from you
Please open your Codespace and check whether docs/final/feature-plan.md exists on feature/berlinam-final.

If it exists locally, paste its contents here or attach the file. If it doesn't exist, we need to create it first.

Once we have the plan, I can help you implement the feature in your Codespace step by step, including the Prisma model, migration, tRPC procedures, UI, three Jest tests, demo seed script, and final test-results table—without committing or pushing anything.
I can help carry out this implementation, but I still need the actual contents of docs/final/feature-plan.md.

I checked the feature/berlinam-final branch in your repository earlier, and that file returned 404. I don't want to implement the wrong feature based on assumptions.

Please do this in your Codespace:
1. Open the Explorer in VS Code.
2. Look for docs/final/feature-plan.md.
3. If it exists, open it and paste its contents here.
4. If it doesn't exist, tell me, and we'll create it first.
Once I have the plan, I'll help you implement it in the right order:
1. Inspect the existing code and identify the exact files to change.
2. Implement the database, API, and UI changes.
3. Add at least three Jest unit tests.
4. Add the idempotent seed:demo script.
5. Run npx prisma migrate dev, npm test, and npm run check-types in your Codespace.
6. Update the feature plan with the actual test results.
7. List the files you need to commit.
Your branch and Git history will remain untouched by commits or pushes from me.
(I forgot to commit my feature plan)

6. (outputs from commands)
 npm run check-types

> spliit2@0.1.0 check-types
> tsc --noEmit

ls: cannot access 'src/app/groups/[groupId]/expenses/expense-comments.tsx': No such file or directory
ls: cannot access 'src/trpc/routers/groups/expenses/comments/': No such file or directory

> spliit2@0.1.0 test
> jest

 PASS   Pacific/Auckland  src/lib/totals.test.ts
 PASS   Pacific/Auckland  src/lib/balances.test.ts
 PASS   Pacific/Auckland  src/lib/api.test.ts
 PASS   Pacific/Auckland  src/lib/date-groups.test.ts
 PASS   Pacific/Auckland  src/lib/uploaded-image-url.test.ts
 PASS   Pacific/Auckland  src/lib/shares.test.ts
 PASS   Pacific/Auckland  src/components/ui/form.test.tsx
 PASS   Pacific/Auckland  src/lib/monthly-spending.test.ts
 PASS   Pacific/Auckland  src/lib/analytics/providers/umami.test.tsx
 PASS   Pacific/Auckland  src/lib/recurrence.test.ts
 PASS   Pacific/Auckland  src/app/groups/[groupId]/expenses/create-from-receipt-button-actions.test.ts
 PASS   Pacific/Auckland  src/lib/analytics/analytics.test.tsx
 PASS   Pacific/Auckland  src/components/expense-form-actions.test.ts
 PASS   Pacific/Auckland  src/lib/utils.test.ts
 PASS   Pacific/Auckland  src/lib/currency-conversion.test.ts
 PASS   Pacific/Auckland  src/app/groups/[groupId]/stats/stats-range.test.ts
 PASS   Pacific/Auckland  src/lib/env.test.ts
 PASS   Pacific/Auckland  src/lib/analytics/anonymize-path.test.ts
 PASS   Pacific/Auckland  src/lib/schemas.test.ts
 PASS   Pacific/Auckland  src/lib/openai.test.ts
 PASS   Pacific/Auckland  src/lib/cron.test.ts
 PASS   America/Los_Angeles  src/lib/env.test.ts
 PASS   America/Los_Angeles  src/components/ui/form.test.tsx
 PASS   America/Los_Angeles  src/lib/totals.test.ts
 PASS   America/Los_Angeles  src/lib/analytics/analytics.test.tsx
 PASS   America/Los_Angeles  src/lib/balances.test.ts
 PASS   America/Los_Angeles  src/lib/openai.test.ts
 PASS   America/Los_Angeles  src/lib/analytics/providers/umami.test.tsx
 PASS   America/Los_Angeles  src/lib/date-groups.test.ts
 PASS   America/Los_Angeles  src/app/groups/[groupId]/expenses/create-from-receipt-button-actions.test.ts
 PASS   America/Los_Angeles  src/lib/api.test.ts
 PASS   America/Los_Angeles  src/lib/uploaded-image-url.test.ts
 PASS   America/Los_Angeles  src/components/expense-form-actions.test.ts
 PASS   America/Los_Angeles  src/lib/schemas.test.ts
 PASS   America/Los_Angeles  src/lib/shares.test.ts
 PASS   America/Los_Angeles  src/lib/currency-conversion.test.ts
 PASS   America/Los_Angeles  src/lib/utils.test.ts
 PASS   America/Los_Angeles  src/lib/monthly-spending.test.ts
 PASS   America/Los_Angeles  src/lib/analytics/anonymize-path.test.ts
 PASS   America/Los_Angeles  src/app/groups/[groupId]/stats/stats-range.test.ts
 PASS   America/Los_Angeles  src/lib/recurrence.test.ts
 PASS   America/Los_Angeles  src/lib/cron.test.ts

Test Suites: 42 passed, 42 total
Tests:       510 passed, 510 total
Snapshots:   0 total
Time:        5.468 s
Ran all test suites in 2 projects.

7. chat solution

We just need to get the Expense Comments feature implemented before worrying about submitting your project.
Where you are right now
You've already:
- Run npm test successfully (510 tests passed).
- Run npm run check-types without errors.
- Created your feature plan in docs/final/feature-plan.md.
- Identified which files need to change.
What you haven't done yet is implement the Expense Comments feature.
Step 1: Open your Codespace
Open your GitHub Codespace for:

berlina-m/cis285-final-berlinam

Open the terminal at the bottom of VS Code.
Step 2: Verify your branch
Copy and run:
pwd
git branch --show-current
git status


You should be on:
feature/berlinam-final


Don't switch branches, commit, or push.
Step 3: Open your coding agent
Open the Copilot or Codex coding agent you have been using in VS Code.

Give it this prompt:
I need you to implement my Expense Comments feature for my CIS 285 final project.

First, read:
- docs/final/feature-plan.md
- prisma/schema.prisma
- src/lib/api.ts
- src/lib/schemas.ts
- src/trpc/routers/groups/expenses/index.ts
- src/app/groups/[groupId]/expenses/edit-expense-form.tsx
Follow the feature plan exactly.

Implement all of the following:
1. Add the ExpenseComment Prisma model and relationships.
2. Create the database migration named add_expense_comments.
3. Add functions to create and retrieve comments.
4. Add Zod validation (1–1000 characters after trimming).
5. Add tRPC procedures for listing and creating comments.
6. Register the procedures in the expense router.
7. Create the expense-comments.tsx component.
8. Display comments on the expense edit page.
9. Add English localization strings.
10. Write at least three Jest unit tests.
11. Add an idempotent seed:demo script that creates the final-demo group, three participants, sample expenses, and comments.
Preserve existing functionality and existing database data. Do not edit old migrations or delete/reset the database. Do not modify .devcontainer/.

Do not create branches, commit, or push.

After implementation, run npm test and npm run check-types. Fix errors caused by your changes.

Do not claim completion until all requirements are implemented. Report every changed and created file and the actual test results.

Finally, update docs/final/feature-plan.md with a Test results table containing requirement, test, and pass/fail columns.




Step 4: Let the coding agent finish
It may ask you to approve commands, such as running a Prisma migration. Review the command before approving it.

In particular:
- Do not approve any command that resets or deletes your database.
- Do not approve Git commit or push commands.
- Do not let it modify .devcontainer/.
Step 5: Come back here
When the coding agent finishes, send me:
1. Its final response.
2. The list of changed files.
3. Any errors it encountered.
I'll compare the implementation against your feature plan and help you verify it.

For now, just do Steps 1 and 2. Send me the terminal output, and we'll proceed together.

8. more outputs

Implemented Expense Comments end to end: comments are scoped to their group and expense, optionally attributed to the active participant, and validated after trimming to 1–1,000 characters. The edit page displays comments and supports posting new ones. The demo seed uses stable IDs and upserts.



**Validation**

- `npm test` — **PASS**, 44 suites and 524 tests.
- `npm run check-types` — **PASS**.
- `npx prisma validate` — **PASS**.
- Changed-file formatting and whitespace checks — **PASS**.

The migration was created but not applied, and `seed:demo` was not run against a database, so existing database data was left untouched. `.devcontainer/` was not modified.



**Changed files**

- `feature-plan.md` — includes the requested test-results table.
- `en-US.json`
- `package.json`
- `schema.prisma`
- `edit-expense-form.tsx`
- `api.ts`
- `schemas.ts`
- `schemas.test.ts`
- `index.ts`

**Created files**

- `migration.sql`
- `seed-demo.ts`
- `expense-comments.tsx`
- `expense-comments.test.ts`
- `create.procedure.ts`
- `list.procedure.ts`

The Prisma client was regenerated under `src/generated/prisma/`. No branch, commit, or push was made.

docs/final/feature-plan.md
 M messages/en-US.json
 M package.json
 M prisma/schema.prisma
 M src/app/groups/[groupId]/expenses/edit-expense-form.tsx
 M src/lib/api.ts
 M src/lib/schemas.test.ts
 M src/lib/schemas.ts
 M src/trpc/routers/groups/expenses/index.ts
?? prisma/migrations/20261206000000_add_expense_comments/
?? prisma/seed-demo.ts
?? src/app/groups/[groupId]/expenses/expense-comments.tsx

src/trpc/routers/groups/expenses:
comments  create.procedure.ts  delete.procedure.ts  get.procedure.ts  index.ts  list.procedure.ts  update.procedure.ts

src/trpc/routers/groups/expenses/comments:
create.procedure.ts  list.procedure.ts
'[expenseId]'              category-icon.tsx         create-from-receipt-button-actions.test.ts   documents-count.tsx     expense-comments.tsx   export
 active-user-balance.tsx   create                    create-from-receipt-button-actions.ts        edit-expense-form.tsx   expense-form.tsx       page.client.tsx
 active-user-modal.tsx     create-expense-form.tsx   create-from-receipt-button.tsx               expense-card.tsx        expense-list.tsx       page.tsx

 src/lib/expense-comments.test.ts
src/generated/prisma/models/ExpenseComment.ts
src/app/groups/[groupId]/expenses/expense-comments.tsx

M src/lib/schemas.test.ts
 M src/lib/schemas.ts
 M src/trpc/routers/groups/expenses/index.ts
?? prisma/migrations/20261206000000_add_expense_comments/migration.sql
?? prisma/seed-demo.ts
?? src/app/groups/[groupId]/expenses/expense-comments.tsx
?? src/lib/expense-comments.test.ts
?? src/trpc/routers/groups/expenses/comments/create.procedure.ts
?? src/trpc/routers/groups/expenses/comments/list.procedure.ts

> spliit2@0.1.0 test
> jest --runInBand

 PASS   Pacific/Auckland  src/lib/totals.test.ts
 PASS   Pacific/Auckland  src/lib/balances.test.ts
 PASS   Pacific/Auckland  src/lib/api.test.ts
 PASS   Pacific/Auckland  src/lib/date-groups.test.ts
 PASS   Pacific/Auckland  src/lib/uploaded-image-url.test.ts
 PASS   Pacific/Auckland  src/lib/shares.test.ts
 PASS   Pacific/Auckland  src/components/ui/form.test.tsx
 PASS   Pacific/Auckland  src/lib/monthly-spending.test.ts
 PASS   Pacific/Auckland  src/lib/analytics/providers/umami.test.tsx
 PASS   Pacific/Auckland  src/lib/recurrence.test.ts
 PASS   Pacific/Auckland  src/app/groups/[groupId]/expenses/create-from-receipt-button-actions.test.ts
 PASS   Pacific/Auckland  src/lib/analytics/analytics.test.tsx
 PASS   Pacific/Auckland  src/components/expense-form-actions.test.ts
 PASS   Pacific/Auckland  src/lib/utils.test.ts
 PASS   Pacific/Auckland  src/lib/expense-comments.test.ts
 PASS   Pacific/Auckland  src/lib/currency-conversion.test.ts
 PASS   Pacific/Auckland  src/app/groups/[groupId]/stats/stats-range.test.ts
 PASS   Pacific/Auckland  src/lib/env.test.ts
 PASS   Pacific/Auckland  src/lib/schemas.test.ts
 PASS   Pacific/Auckland  src/lib/analytics/anonymize-path.test.ts
 PASS   Pacific/Auckland  src/lib/openai.test.ts
 PASS   Pacific/Auckland  src/lib/cron.test.ts
 PASS   America/Los_Angeles  src/lib/totals.test.ts
 PASS   America/Los_Angeles  src/components/ui/form.test.tsx
 PASS   America/Los_Angeles  src/lib/env.test.ts
 PASS   America/Los_Angeles  src/lib/balances.test.ts
 PASS   America/Los_Angeles  src/lib/analytics/providers/umami.test.tsx
 PASS   America/Los_Angeles  src/lib/analytics/analytics.test.tsx
 PASS   America/Los_Angeles  src/lib/date-groups.test.ts
 PASS   America/Los_Angeles  src/app/groups/[groupId]/expenses/create-from-receipt-button-actions.test.ts
 PASS   America/Los_Angeles  src/components/expense-form-actions.test.ts
 PASS   America/Los_Angeles  src/lib/schemas.test.ts
 PASS   America/Los_Angeles  src/lib/currency-conversion.test.ts
 PASS   America/Los_Angeles  src/lib/shares.test.ts
 PASS   America/Los_Angeles  src/lib/expense-comments.test.ts
 PASS   America/Los_Angeles  src/lib/utils.test.ts
 PASS   America/Los_Angeles  src/lib/api.test.ts
 PASS   America/Los_Angeles  src/lib/uploaded-image-url.test.ts
 PASS   America/Los_Angeles  src/lib/monthly-spending.test.ts
 PASS   America/Los_Angeles  src/lib/recurrence.test.ts
 PASS   America/Los_Angeles  src/app/groups/[groupId]/stats/stats-range.test.ts
 PASS   America/Los_Angeles  src/lib/cron.test.ts
 PASS   America/Los_Angeles  src/lib/analytics/anonymize-path.test.ts
 PASS   America/Los_Angeles  src/lib/openai.test.ts

Test Suites: 44 passed, 44 total
Tests:       524 passed, 524 total
Snapshots:   0 total
Time:        6.904 s
Ran all test suites in 2 projects.

spliit2@0.1.0 check-types
> tsc --noEmit

◇ injected env (3) from .env
Loaded Prisma config from prisma.config.ts.

Prisma schema loaded from prisma/schema.prisma.
The schema at prisma/schema.prisma is valid 🚀

CONSTRAINT "ExpenseComment_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ExpenseComment_expenseId_createdAt_idx" ON "ExpenseComment"("expenseId", "createdAt");

ALTER TABLE "ExpenseComment" ADD CONSTRAINT "ExpenseComment_expenseId_fkey" FOREIGN KEY ("expenseId") REFERENCES "Expense"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ExpenseComment" ADD CONSTRAINT "ExpenseComment_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "Participant"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "ExpenseComment" (
    "id" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expenseId" TEXT NOT NULL,
    "participantId" TEXT,

    CONSTRAINT "ExpenseComment_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ExpenseComment_expenseId_createdAt_idx" ON "ExpenseComment"("expenseId", "createdAt");

ALTER TABLE "ExpenseComment" ADD CONSTRAINT "ExpenseComment_expenseId_fkey" FOREIGN KEY ("expenseId") REFERENCES "Expense"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ExpenseComment" ADD CONSTRAINT "ExpenseComment_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "Participant"("id") ON DELETE SET NULL ON UPDATE CASCADE;

datasource: {
    // Migrate / introspection use a direct (non-pooled) connection. Fall back to
    // the pooled URL when a dedicated direct URL is not configured.
    url:
      process.env.POSTGRES_URL_NON_POOLING ??
      process.env.POSTGRES_PRISMA_URL ??
      '',
  },
})

$ node -e "console.log('POSTGRES_URL_NON_POOLING:', !!process.env.POSTGRES_URL_NON_POOLING); console.log('POSTGRES_PRISMA_URL:', !!process.env.POSTGRES_PRISMA_URL)"
node -e "console.log('POSTGRES_URL_NON_POOLING:', cat prisma.config.tsprocess.env.POSTGRES_URL_NON_POOLING); console.log('POSTGRES_PRISMA_URL:', cat prisma.config.tsprocess.env.POSTGRES_PRISMA_URL)"
[eval]:1
console.log('POSTGRES_URL_NON_POOLING:', cat prisma.config.tsprocess.env.POSTGRES_URL_NON_POOLING); console.log('POSTGRES_PRISMA_URL:', cat prisma.config.tsprocess.env.POSTGRES_PRISMA_URL)
                                         ^^^
Expected ',', got 'ident'

SyntaxError: missing ) after argument list
    at makeContextifyScript (node:internal/vm:194:14)
    at compileScript (node:internal/process/execution:388:10)
    at evalTypeScript (node:internal/process/execution:260:22)
    at node:internal/main/eval_string:71:3

Node.js v24.22.3

nsole.log("POSTGRES_PRISMA_URL:", !!process.env.POSTGRES_PRISMA_URL)'
POSTGRES_URL_NON_POOLING: false
POSTGRES_PRISMA_URL: false

POSTGRES_PRISMA_URL=<configured>
POSTGRES_URL_NON_POOLING=<configured>

◇ injected env (3) from .env
Loaded Prisma config from prisma.config.ts.

Prisma schema loaded from prisma/schema.prisma.
Datasource "db": PostgreSQL database "postgres", schema "public" at "localhost"

29 migrations found in prisma/migrations
Following migration have not yet been applied:
20261206000000_add_expense_comments

To apply migrations in development run prisma migrate dev.
To apply migrations in production run prisma migrate deploy.

**.devcontainer/docker-compose.yml:12:    # Share the db container's network so PostgreSQL is reachable at localhost:5432**\
**.devcontainer/docker-compose.yml:19:    image: postgres:17**\
**.devcontainer/docker-compose.yml:22:      POSTGRES_USER: postgres**\
**.devcontainer/docker-compose.yml:23:      POSTGRES_PASSWORD: "1234"**\
**.devcontainer/docker-compose.yml:24:      POSTGRES_DB: postgres**\
**.devcontainer/docker-compose.yml:26:      - postgres-data:/var/lib/postgresql/data**\
**.devcontainer/docker-compose.yml:28:      test: ["CMD-SHELL", "pg_isready -U postgres"]**\
**.devcontainer/docker-compose.yml:34:  postgres-data:**\
**.devcontainer/post-create.sh:5:# 1. Environment file. .env.example points to postgres:1234@localhost, which is**\
**.devcontainer/post-create.sh:7:#    (Upstream's container.env.example uses ${POSTGRES_PASSWORD}, which Prisma's**\
**.devcontainer/post-create.sh:26:  (echo > /dev/tcp/127.0.0.1/5432) >/dev/null 2>&1 && break**

.devcontainer/docker-compose.yml:12:    # Share the db container's network so PostgreSQL is reachable at localhost:5432
.devcontainer/docker-compose.yml:19:    image: postgres:17
.devcontainer/docker-compose.yml:22:      POSTGRES_USER: postgres
.devcontainer/docker-compose.yml:23:      POSTGRES_PASSWORD: "1234"
.devcontainer/docker-compose.yml:24:      POSTGRES_DB: postgres
.devcontainer/docker-compose.yml:26:      - postgres-data:/var/lib/postgresql/data
.devcontainer/docker-compose.yml:28:      test: ["CMD-SHELL", "pg_isready -U postgres"]
.devcontainer/docker-compose.yml:34:  postgres-data:
.devcontainer/post-create.sh:5:# 1. Environment file. .env.example points to postgres:1234@localhost, which is
.devcontainer/post-create.sh:7:#    (Upstream's container.env.example uses ${POSTGRES_PASSWORD}, which Prisma's
.devcontainer/post-create.sh:26:  (echo > /dev/tcp/127.0.0.1/5432) >/dev/null 2>&1 && break
@berlina-m ➜ /workspaces/cis285-final-berlinam (feature/berlinam-final) $ cat .devcontainer/post-create.sh
#!/usr/bin/env bash
# CIS 285 Final Project – runs once after the Codespace / dev container is created.
set -euo pipefail

# 1. Environment file. .env.example points to postgres:1234@localhost, which is
#    correct here because the app shares the db container's network.
#    (Upstream's container.env.example uses ${POSTGRES_PASSWORD}, which Prisma's
#    dotenv loader does not expand, so it is NOT used.)
if [ ! -f .env ]; then
  cp .env.example .env
fi

# 2. In GitHub Codespaces the app is opened at https://<name>-3000.app.github.dev.
#    Spliit only accepts Server Actions from localhost:3000 or BASE_URL, so set it.
if [ -n "${CODESPACE_NAME:-}" ]; then
  url="https://${CODESPACE_NAME}-3000.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}"
  if grep -q '^BASE_URL=' .env; then
    sed -i "s|^BASE_URL=.*|BASE_URL=${url}|" .env
  else
    echo "BASE_URL=${url}" >> .env
  fi
fi

# 3. Wait for PostgreSQL (normally already healthy).
for _ in $(seq 1 60); do
  (echo > /dev/tcp/127.0.0.1/5432) >/dev/null 2>&1 && break
  sleep 1
done

# 4. Install dependencies. Spliit's "postinstall" script runs
#    `prisma migrate deploy && prisma generate`, so this also applies ALL
#    migrations, including the ones students add.
npm ci || npm install

# 5. Load the student's demo data, if the project defines it (required for the final).
if npm run | grep -q 'seed:demo'; then
  npm run seed:demo
fi

echo "Setup complete. The app starts automatically on port 3000 (npm run dev)."

◇ injected env (3) from .env
Loaded Prisma config from prisma.config.ts.

Prisma schema loaded from prisma/schema.prisma.
Datasource "db": PostgreSQL database "postgres", schema "public" at "localhost"

29 migrations found in prisma/migrations

Applying migration `20261206000000_add_expense_comments`

The following migration(s) have been applied:

migrations/
  └─ 20261206000000_add_expense_comments/
    └─ migration.sql

All migrations have been successfully applied.

◇ injected env (3) from .env
Loaded Prisma config from prisma.config.ts.

Prisma schema loaded from prisma/schema.prisma.
Datasource "db": PostgreSQL database "postgres", schema "public" at "localhost"

29 migrations found in prisma/migrations

Database schema is up to date!


