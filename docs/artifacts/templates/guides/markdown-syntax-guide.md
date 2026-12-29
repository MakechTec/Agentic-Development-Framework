# Markdown Syntax Guide: Structure, Tables & Formatting Standards

## 1. Core Structure & Hierarchy

Consistent heading structures make documentation easy to skim, search, and navigate across different platforms.

### Heading Hierarchy

Always maintain a strict nested heading order. **Never skip levels** (e.g., jump from `#` directly to `###`).

```markdown
# Document Title (H1 - Single instance per document)

## Major Section (H2)

### Subsection / Subtopic (H3)

#### Detailed Aspect (H4)

```

### Text Emphasis Guidelines

Use emphasis intentionally to guide the reader’s eye—avoid over-formatting.

* **Bold (`**text**`):** Use for key terminology, UI buttons, actions, or critical parameters.
* *Italics (`*text*`):* Use for book/article titles, variables in prose, or foreign phrases.
* `Inline Code (`code`)`: Use for exact filenames, CLI commands, environmental variables, status codes, and code elements within prose.

---

## 2. Formatting Tables

Tables organize complex multi-variable data, system parameters, API attributes, and comparisons.

### Syntax & Alignment

Use colons (`:`) within the delimiter row to set column text alignment:

```markdown
| Left-Aligned (Default) | Center-Aligned | Right-Aligned |
| :--- | :---: | ---: |
| Text, parameters, descriptions | Categories, status, dates | Metrics, sizes, numbers |

```

### Table Best Practices

1. **Always Include a Header Row:** Clearly label every column.
2. **Keep Data Scannable:** Do not paste huge paragraphs inside table cells. Keep text concise.
3. **Use Inline Code for Technical Items:** Wrap API keys, parameters, and variable names in backticks.

#### Example: API Parameter Table

```markdown
| Parameter | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `user_id` | `string` | **Yes** | Unique identifier for the account holder |
| `timeout` | `integer` | No | Request timeout duration in seconds (Default: `30`) |
| `status` | `enum` | **Yes** | Account state: `active`, `suspended`, `pending` |

```

---

## 3. Labels, Callout Blocks & Quotes

Use callouts and blockquotes to pull out critical information, warnings, and supplementary notes without breaking prose flow.

### Standard Markdown Blockquotes

Use `>` for general quotes, contextual notes, or high-level summaries:

```markdown
> **Key Takeaway:** Always run database migrations during scheduled maintenance windows to prevent lock conflicts.

```

### GitHub-Flavored Markdown (GFM) Callout Alerts

Many modern platforms (GitHub, GitLab, Obsidian, Notion) support GFM callout labels using standard syntax tags:

```markdown
> [!NOTE]
> Standard operational info or helpful background context.

> [!TIP]
> Best practices or shortcut recommendations to save time.

> [!IMPORTANT]
> Crucial instructions that must be followed for successful deployment.

> [!WARNING]
> Critical warnings regarding actions that could cause failure or data loss.

> [!CAUTION]
> Safety-critical actions that carry security risks or hardware impacts.

```

---

## 4. Code Blocks & Formatting Syntax

Always specify the language identifier after opening a code fence (`````) to ensure proper syntax highlighting.

### Multi-Language Code Blocks

```markdown
```json
{
  "api_version": "v2",
  "environment": "production",
  "max_retries": 3
}
```

```bash
# Execute deployment script with elevated privileges
sudo ./deploy_service.sh --env=production --clean
```

```

---

## 5. Lists & Task Checklists

Structure sequential procedures or flat item sets using bullet points, numbered lists, or dynamic checklists.

### Ordered vs. Unordered Lists

* **Unordered (`*` or `-`):** Use for unordered feature sets, entity attributes, or specifications.
* **Ordered (`1.`, `2.`):** Use strictly for **step-by-step procedures** where order matters.

### Interactive Task Lists

Task lists work well for tracking documentation progress, setup steps, or pull request checklists:

```markdown
### Deployment Pre-flight Checklist
- [x] Database migration scripts validated in staging
- [x] Environment secrets rotated
- [ ] Load balancer health checks configured
- [ ] On-call engineer notified

```

---

## 6. Style & Formatting Standards

To ensure your Markdown documentation remains easy to edit and maintain across different editors:

1. **Keep Raw Markdown Readable:** Leave a single blank line before and after tables, code blocks, lists, and headings.
2. **Use Relative Links:** When linking across repository docs, use relative paths (`./docs/setup.md`) rather than full URL paths.
3. **Avoid Raw HTML:** Stick to standard Markdown tags. Avoid using inline `<br>`, `<b>`, or `<font>` tags, which break rendering on text-only Markdown parsers.