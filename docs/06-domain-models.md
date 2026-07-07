# Domain Models

## Core entities

### SpecRequest
Represents the user's original request.

Suggested fields:
- id
- title
- problemStatement
- targetUser
- platform
- constraints
- createdAt
- updatedAt

### ClarificationQuestion
Represents a follow-up question asked by the system.

Suggested fields:
- id
- specRequestId
- question
- reason
- order

### ClarificationAnswer
Represents the user's answer to a clarification question.

Suggested fields:
- id
- clarificationQuestionId
- answer

### KnowledgeDocument
Represents a source document.

Suggested fields:
- id
- title
- category
- tags
- sourceType
- rawContent
- status
- createdAt

### DocumentChunk
Represents a retrievable chunk.

Suggested fields:
- id
- knowledgeDocumentId
- chunkIndex
- content
- embeddingRef
- tokenCount

### RetrievalResult
Represents matched content used during generation.

Suggested fields:
- documentId
- chunkId
- score
- excerpt

### GeneratedSpec
Represents the final structured output.

Suggested fields:
- id
- specRequestId
- summary
- assumptions
- uiPattern
- recommendedComponents
- interactionBehavior
- statesAndEdgeCases
- accessibilityRequirements
- contentConsiderations
- acceptanceCriteria
- openQuestions
- sourceRefs
- createdAt

### EvaluationRun
Optional entity for later validation work.

Suggested fields:
- id
- generatedSpecId
- rubricVersion
- notes
- score
