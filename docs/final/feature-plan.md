Feature Plan
Section 1: Architecture and Data Model
1. Architecture Component Diagram
The architecture component diagram shows how the different parts of Spliit work together, from the user's web browser to the database. The application uses Next.js and React for the user interface, tRPC to handle communication between the client and server, shared application logic for processing requests, and Prisma to interact with the PostgreSQL database.
The main files represented in this diagram include src/app/, which contains the Next.js pages and layouts; src/components/, which contains reusable interface components; src/trpc/client.tsx, which sets up the tRPC client; and src/app/api/trpc/[trpc]/route.ts, which receives tRPC requests. The root router is defined in src/trpc/routers/_app.ts, which connects the groups and categories routers. The business logic is located in src/lib/api.ts, the validation schemas are in src/lib/schemas.ts, and the Prisma database connection is configured in src/lib/prisma.ts.
Example request: Add an expense
When a user adds an expense, the request travels through several parts of the architecture:
React form: The user opens the expense creation page. The page in src/app/groups/[groupId]/expenses/create/page.tsx renders the form through src/app/groups/[groupId]/expenses/create-expense-form.tsx. The actual form fields and submission handling are in src/app/groups/[groupId]/expenses/expense-form.tsx.
Client-side validation: The form uses React Hook Form and the Zod schema named expenseFormSchema, which is defined in src/lib/schemas.ts. This validates the expense information before it is submitted, including details such as the title, amount, payer, and participants sharing the expense.
tRPC request: After the user submits the form, create-expense-form.tsx calls the trpc.groups.expenses.create.useMutation() mutation. The request is sent through the tRPC client configured in src/trpc/client.tsx and handled by src/app/api/trpc/[trpc]/route.ts.
Server-side routing and validation: The request passes through the root router in src/trpc/routers/_app.ts, then the groups router in src/trpc/routers/groups/index.ts, and finally the expenses router in src/trpc/routers/groups/expenses/index.ts. The create operation is handled by src/trpc/routers/groups/expenses/create.procedure.ts. This procedure validates the submitted information again using expenseFormSchema from src/lib/schemas.ts.
Business logic: The procedure calls createExpense() in src/lib/api.ts. This function checks that the group and selected participants are valid before preparing the expense information for storage. It also records an activity associated with creating the expense.
Database storage: The application uses Prisma to create the expense record in PostgreSQL. The database models are defined in prisma/schema.prisma, and the Prisma connection is configured in src/lib/prisma.ts. Creating an expense can also create related records, such as the participants sharing the expense in ExpensePaidFor and any attached documents in ExpenseDocument.
Response to the user: After the expense is created, the client invalidates the relevant expense and group statistics queries and navigates back to the group's page. The updated information can then be displayed to the user.
This example demonstrates how the architecture separates the user interface, request handling, validation, business logic, and database operations. The React form does not communicate directly with the database. Instead, it sends a request through tRPC, which allows the server to validate and process the information before Prisma saves it.
2. Prisma Class Diagram
The Prisma class diagram represents the existing data models defined in prisma/schema.prisma. It shows how Spliit organizes information about groups, participants, expenses, categories, and activity records. The diagram includes eight models: Group, Participant, Category, Expense, ExpenseDocument, RecurringExpenseLink, ExpensePaidFor, and Activity. It also includes the enums SplitMode, RecurrenceRule, and ActivityType, which define possible values for certain fields.
The relationships in the diagram explain how the models connect. For example, a Group can have multiple Participant and Expense records. Each Expense belongs to a group and identifies the participant who paid for it. The ExpensePaidFor model connects expenses to the participants sharing their costs, while ExpenseDocument stores documents associated with an expense. The Activity model records events that happen within a group.
The diagram also identifies primary keys, foreign keys, optional fields, and the composite primary key in ExpensePaidFor. These details help explain how the database maintains connections between records. The main file for this diagram is prisma/schema.prisma, because it defines the models, fields, enums, and relationships. The database operations that use these models are implemented in src/lib/api.ts, while src/lib/prisma.ts provides the connection to PostgreSQL.
Together, the two diagrams provide different views of the application. The architecture component diagram explains how a request moves through the application, while the Prisma class diagram explains how the application's data is organized and related in the database.


# Feature Plan: Expense Comments

## 1. Existing System (Part A)

### Architecture

The existing architecture is documented in `design/final/architecture.puml`. The diagram shows how Spliit is organized into the client, presentation, API, business logic, and database layers. The React interface is built with Next.js, and tRPC handles communication between the client and server. The main files include `src/app/` for Next.js pages, `src/components/` for reusable interface components, `src/trpc/client.tsx` for the tRPC client, and `src/app/api/trpc/[trpc]/route.ts` for receiving API requests. The root router in `src/trpc/routers/_app.ts` connects the groups and categories routers. Application logic is located in `src/lib/api.ts`, validation schemas are in `src/lib/schemas.ts`, and `src/lib/prisma.ts` provides the Prisma database connection.

**Request trace: Add an expense**

When a user adds an expense, the request begins with the React form. The page `src/app/groups/[groupId]/expenses/create/page.tsx` renders `CreateExpenseForm` from `src/app/groups/[groupId]/expenses/create-expense-form.tsx`. The form itself is implemented in `src/app/groups/[groupId]/expenses/expense-form.tsx`. It uses React Hook Form and the `expenseFormSchema` validation rules in `src/lib/schemas.ts` to check the submitted information.

When the user submits the form, `create-expense-form.tsx` calls `trpc.groups.expenses.create.useMutation()`. The request passes through the tRPC client in `src/trpc/client.tsx` and the API route in `src/app/api/trpc/[trpc]/route.ts`. It then travels through `src/trpc/routers/_app.ts`, `src/trpc/routers/groups/index.ts`, and `src/trpc/routers/groups/expenses/index.ts` until it reaches `src/trpc/routers/groups/expenses/create.procedure.ts`. The procedure validates the input again using `expenseFormSchema` and calls `createExpense()` in `src/lib/api.ts`. That function checks that the group and participants are valid before using Prisma to create the expense in PostgreSQL. The database models are defined in `prisma/schema.prisma`, and the connection is configured in `src/lib/prisma.ts`. After the expense is created, the client refreshes the relevant expense and statistics queries and returns the user to the group page.

### Data Model

The existing data model is documented in `design/final/data-model.puml`. It represents the Prisma models defined in `prisma/schema.prisma`, including `Group`, `Participant`, `Category`, `Expense`, `ExpenseDocument`, `RecurringExpenseLink`, `ExpensePaidFor`, and `Activity`. It also includes the `SplitMode`, `RecurrenceRule`, and `ActivityType` enums. The diagram explains how groups contain participants and expenses, how participants pay for or share expenses, and how documents and activities are associated with groups and expenses. It also identifies primary keys, foreign keys, optional fields, and the composite primary key in `ExpensePaidFor`. The database operations using these models are implemented in `src/lib/api.ts`, with the Prisma connection configured in `src/lib/prisma.ts`.

## 2. Existing Code I Will Change

The following existing files will be involved in implementing expense comments:

| File | Purpose |
|---|---|
| `prisma/schema.prisma` | Defines the database models. I will add the new `ExpenseComment` model and its relationships to `Expense` and `Participant`. |
| `src/lib/api.ts` | Contains application logic and Prisma database operations. I will add functions to create and retrieve expense comments. |
| `src/trpc/routers/groups/expenses/index.ts` | Registers the existing expense procedures. I will add the comments procedures to this router. |
| `src/app/groups/[groupId]/expenses/edit-expense-form.tsx` | Loads and updates an existing expense. I will integrate the expense comments section into this component. |

The following files will be added:

| New file | Purpose |
|---|---|
| `src/trpc/routers/groups/expenses/comments/list.procedure.ts` | Defines the tRPC query for retrieving comments belonging to an expense. |
| `src/trpc/routers/groups/expenses/comments/create.procedure.ts` | Defines the tRPC mutation for submitting a new comment. |
| `src/app/groups/[groupId]/expenses/expense-comments.tsx` | Displays existing comments and provides a form for adding new comments. |

I will also update `src/lib/schemas.ts` with validation for comment submissions.

## 3. Requirements

### Functional Requirements

**FR-01: View expense comments**

Users must be able to view comments associated with an expense.

- Given an expense has existing comments,
- When a user opens that expense,
- Then the application displays its comments with the author's name and date.

**FR-02: Add an expense comment**

Users must be able to submit a comment on an existing expense.

- Given a user has opened an expense,
- When the user enters a valid comment and submits it,
- Then the comment is saved and appears in the expense's comment section.

**FR-03: Validate comments**

The application must validate comments before saving them.

- Given a user is entering a comment,
- When the user submits an empty comment or a comment longer than 1,000 characters,
- Then the application rejects the submission and displays a validation message.

**FR-04: Associate comments with the correct expense**

Every comment must belong to the expense where it was submitted.

- Given a user submits a comment on an expense,
- When the comment is saved,
- Then the comment is associated with that expense and does not appear under another expense.

### Nonfunctional Requirement

**NFR-01: Preserve existing functionality**

Adding expense comments must not interfere with existing expense creation, editing, deletion, group balances, or expense-splitting functionality.

### Out of Scope

The following features will not be included in this implementation:

- Editing previously submitted comments.
- Deleting comments.
- Replying to individual comments or creating discussion threads.
- Adding images or attachments to comments.
- Real-time notifications when someone posts a comment.
- Private or direct messages between participants.

## 4. Design

### Database Design

I will add a new Prisma model named `ExpenseComment` to `prisma/schema.prisma`.

The model will contain:

| Field | Type | Purpose |
|---|---|---|
| `id` | String | Unique primary key for each comment. |
| `content` | String | The text of the comment. |
| `createdAt` | DateTime | Records when the comment was created. |
| `expenseId` | String | Identifies the expense the comment belongs to. |
| `participantId` | String? | Identifies the participant who wrote the comment, when available. |

The `ExpenseComment` model will have a required relationship with `Expense` and an optional relationship with `Participant`. Deleting an expense will delete its associated comments. If a participant is deleted, the comment can remain while its participant association is set to null.

The existing `Expense` model will gain a `comments` relationship, and the `Participant` model will gain an `expenseComments` relationship.

**Proposed migration name:** `add_expense_comments`

The migration will be generated after updating the Prisma schema using:

`npx prisma migrate dev --name add_expense_comments`

### API Design

I will add two tRPC procedures under the existing expense router.

**1. List comments**

- Procedure: `groups.expenses.comments.list`
- Type: Query
- Input:
  - `groupId`: required nonempty string.
  - `expenseId`: required nonempty string.
- Purpose: Retrieves comments belonging to the specified expense, including their author information when available.
- Validation: Uses Zod to validate the group and expense IDs. The server must also verify that the expense belongs to the specified group.

**2. Create comment**

- Procedure: `groups.expenses.comments.create`
- Type: Mutation
- Input:
  - `groupId`: required nonempty string.
  - `expenseId`: required nonempty string.
  - `participantId`: optional participant ID.
  - `content`: required string between 1 and 1,000 characters after trimming whitespace.
- Purpose: Creates a new comment associated with the specified expense.
- Validation: Uses Zod to reject empty comments and comments exceeding the character limit. The server must verify that the expense belongs to the group and that the participant, if provided, belongs to that group.

The procedures will call the corresponding functions in `src/lib/api.ts` to retrieve and save comments through Prisma.

### UI Design

The expense edit page will be updated to include a comments section below the existing expense form.

The relevant existing files are:

- `src/app/groups/[groupId]/expenses/[expenseId]/edit/page.tsx` — loads the expense edit page.
- `src/app/groups/[groupId]/expenses/edit-expense-form.tsx` — loads the expense and renders the form.

I will create a reusable component named `src/app/groups/[groupId]/expenses/expense-comments.tsx`.

The component will:
- Display the comments associated with the selected expense.
- Show the comment author's participant name when available.
- Display the date and time each comment was created.
- Provide a text area for entering a new comment.
- Provide a submit button.
- Display validation errors when a comment is invalid.
- Refresh the comment list after a successful submission.

### Sequence Diagram

The sequence diagram will be saved as `design/final/sequence.puml`.

It will illustrate how a comment travels from the React interface through the tRPC API and application logic to the Prisma database.

The main participants in the sequence are:

1. User
2. Expense Comments React Component
3. tRPC Client
4. Comments tRPC Procedure
5. Application Logic (`src/lib/api.ts`)
6. Prisma
7. PostgreSQL Database

The sequence will show both retrieving existing comments and submitting a new comment. For a new comment, the server validates the input, verifies the expense and participant associations, saves the comment through Prisma, and returns the result to the React component.