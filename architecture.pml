@startuml
title Spliit - Component Diagram

left to right direction
skinparam componentStyle uml2
skinparam packageStyle rectangle

actor User

package "Client Layer" {
    component "Web Browser" as Browser
    component "React UI Components\nsrc/components/" as Components
}

package "Presentation Layer - Next.js" {
    component "Next.js Pages and Layouts\nsrc/app/" as Pages
}

package "API Layer - tRPC" {
    component "tRPC Client\nsrc/trpc/client.tsx" as Client
    component "tRPC API Route\nsrc/app/api/trpc/" as API
    component "Application Router\nsrc/trpc/routers/_app.ts" as AppRouter
    component "Groups Router" as Groups
    component "Categories Router" as Categories
}

package "Shared Logic Layer" {
    component "Business Logic\nsrc/lib/" as Logic
    component "Validation Schemas\nsrc/lib/schemas.ts" as Schemas
}

package "Data Access Layer" {
    component "Prisma ORM\nsrc/lib/prisma.ts" as Prisma
}

database "PostgreSQL Database" as DB

User --> Browser
Browser --> Pages : HTTP / HTTPS
Pages --> Components : Render UI
Components --> Client : User interactions
Client --> API : tRPC requests
API --> AppRouter : Handle requests
AppRouter --> Groups
AppRouter --> Categories
Groups --> Logic : Use shared logic
Categories --> Logic : Use shared logic
Groups --> Schemas : Validate input
Logic --> Prisma : Database operations
Prisma --> DB : SQL queries

@enduml
