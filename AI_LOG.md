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