# Knowledge Base Plan

## V1 seed content

Start with 20 to 50 small, high-signal source documents.

## Suggested document categories

- Design principles
- Component usage guidelines
- Form patterns
- Table and data display patterns
- Loading, empty, and error state guidance
- Accessibility requirements
- Content and voice guidance
- Responsive rules
- Acceptance criteria examples
- Engineering constraints and API conventions

## Suggested folder structure

```text
content/
  knowledge-base/
    design-principles/
    components/
    patterns/
    accessibility/
    content/
    engineering/
    examples/
```

## Example document format

```md
---
title: Data Table Selection Patterns
category: patterns
tags: [table, selection, bulk-actions]
---

Use row selection only when a clear multi-item action exists.
Bulk action toolbars should appear only after selection begins.
Keyboard access must support selecting rows without a mouse.
```

## Guidance

Prefer concise, opinionated documents over huge generic references.
