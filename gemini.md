# OpenClaw for Normies Project Memory

## Purpose
This file tracks the project's data schemas, architectural rules, and behavioral invariants.

## Data Schemas

### Course Chapter (Module)
```json
{
  "id": "number",
  "title": "string",
  "description": "string",
  "icon": "string",
  "videoMetadata": {
    "file": "string",
    "duration": "string",
    "content": "string",
    "url": "string (optional)"
  },
  "lessons": [
    {
      "id": "string",
      "title": "string",
      "content": "markdown_string",
      "lessonNumber": "number"
    }
  ],
  "checklist": ["string"]
}
```

## Architectural Invariants
1. All chapters are written in Markdown.
2. Naming convention: `NN-title.md` (e.g., `05-advanced-automation.md`).
3. Content must be "for normies" (simple language, clear steps).
4. Each module has exactly one "big" video defined at the module level.
5. Video blocks in individual lessons are deprecated in favor of the module video.

## Behavioral Rules
- Be proactive but never guess business logic.
- Follow the B.L.A.S.T. protocol.
- Tone: Educational, encouraging, "pilot-like".
- Ensure the module video remains consistent across all lessons within that module.
