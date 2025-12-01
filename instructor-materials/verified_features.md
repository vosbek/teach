# Verified GitHub Copilot Features - Nov 2025

## ✅ VERIFIED: Slash Commands (Official)

**Core Commands** (all verified from official docs):
- `/explain` - Explains selected code step-by-step
- `/fix` - Debugs and patches code errors
- `/doc` - Generates documentation (JSDoc, comments, README)
- `/tests` - Generates unit tests with edge cases
- `/new` - **VERIFIED: EXISTS** - Scaffolds new projects or files ✓
- `/optimize` - Suggests performance improvements
- `/refactor` - Improves code readability and structure

**Other Commands**:
- `/clear` - Starts new chat session
- `/help` - Lists available commands
- `/setupTests` - Sets up testing frameworks
- `/fixTestFailure` - Fixes failing tests via Test Explorer

📚 Source: https://code.visualstudio.com/docs/copilot/copilot-chat#_slash-commands

---

## ✅ VERIFIED: Custom Agents (formerly Chat Modes)

**File Extension**: `.agent.md` (NEW as of 2025)
- **Old**: `.chatmode.md` (still works but deprecated)
- **VS Code**: Auto-converts `.chatmode.md` → `.agent.md`

**Location**: `.github/agents/` directory

**Format**:
```markdown
---
name: security-reviewer
description: Reviews code for security vulnerabilities
tools: ['codebase', 'web']
---

You are a security expert who reviews code for...
```

📚 Source: https://docs.github.com/en/copilot/customizing-copilot/creating-custom-agents

---

## ✅ VERIFIED: Instruction Files

**File**: `.github/copilot-instructions.md`
**Status**: Generally Available (GA) since October 2024
**Scope**: Repository-wide

**Upcoming** (2025 roadmap):
- **Personal Instructions**: User-level global preferences (March 2025) 
- **Path-Specific Instructions**: `.github/instructions/*.instructions.md` with YAML frontmatter (July 2025)

📚 Source: https://docs.github.com/en/copilot/customizing-copilot/adding-custom-instructions-for-github-copilot

---

## ✅ VERIFIED: Prompt Files

**File Extension**: `.prompt.md`
**Location**: `.github/prompts/` directory
**Status**: Public Preview

**Format**:
```markdown
---
description: Generate a React form component
name: create-react-form
---

Create a React form component with the following features:
- Form validation
- Error handling
- Submit button with loading state
```

**Usage**: Type `/create-react-form` in chat

📚 Source: https://code.visualstudio.com/docs/copilot/prompt-crafting

---

## ✅ VERIFIED: 2025 GA Features

**Copilot Edits**: Multi-file coordinated changes (GA)
**Plan Agent**: Break down complex tasks before coding (GA)
**Agent Sessions View**: Track active coding agents (GA)
**Multi-Model Selection**: Claude 3.5 Sonnet, GPT-4o, Gemini 1.5 Pro, OpenAI o1 (GA)
**Enhanced Code Review**: AI-powered PR insights (GA Aug 2025)

📚 Source: VS Code v1.105, v1.106 release notes

---

## ✅ VERIFIED: Model Context Protocol (MCP)

**Status**: Generally Available (GA) as of Oct 2025
**Availability**: 
- Public preview with marketplace (Sep 2025)
- Organization-level MCP registry support (Oct 2025)

**Note**: Organization must enable MCP servers

📚 Source: https://code.visualstudio.com/updates/v1_106#_mcp

---

## ✅ VERIFIED: GitHub Spec-Kit

**What**: Spec-driven development toolkit
**Status**: Experimental/Community project
**Not**: Part of core Copilot features

📚 Source: https://github.com/github/spec-kit

---

## Summary for Training

**Include in Course** (All GA/Generally Available):
- ✅ All slash commands including `/new`
- ✅ Custom agents (`.agent.md` files)
- ✅ Instruction files (`.github/copilot-instructions.md`)
- ✅ Prompt files (`.prompt.md` - note it's preview)
- ✅ Copilot Edits, Plan Agent, Multi-Model
- ✅ Agent Sessions View

**Mention but Don't Deep-Dive** (Preview/Optional):
- MCP (if organization has it enabled)
- Spec-Kit (separate workflow tool, not core Copilot)

**Future Features to Mention** (Coming 2025):
- Personal Instructions (March 2025)
- Path-Specific Instructions (July 2025)
