# ADR-0004: Separate Theme and Plugin Responsibilities

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Users must retain persistent data and business capabilities when changing presentation.
## Alternatives
Theme-contained features simplify one ZIP but cause lock-in/data loss; a mandatory all-purpose plugin creates coupling; duplicating features per theme increases drift.
## Decision
Themes own presentation and editor configuration; companion plugins own persistent data, capabilities, jobs, APIs, and business behavior.
## Rationale and trade-offs
Portability and WordPress norms outweigh multi-package UX and integration design effort.
## Consequences
Interfaces use public hooks/APIs, themes degrade safely without plugins, and plugins work under other themes. Releases/tests may coordinate without sharing versions.
## Validation
Theme-switch and plugin absence/presence tests must prove retained data and graceful rendering.

