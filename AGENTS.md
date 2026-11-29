<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Home editorial presentation is scoped to its first three sections and home-only header; preserve later sections and other pages when changing this design.
- All site copy, prices and links live in `src/lib/site-data.ts`; pages and cards read from it so a price or link changes in one place.
- Site styles are plain semantic classes in `src/styles.css` (rebuilt from the original published site); keep new styling there rather than inline utility colors, and shared content widths in the site-content CSS tokens so sections stay aligned.
- Renamed pages keep their old address as a redirect route so existing links keep working.
- Scroll reveals use the shared client-only ScrollReveal observer and Web Animations API, preserving visible SSR content, avoiding nested animation, and honoring reduced-motion preferences.
- Folder cards use a permanent isolated stack with an explicit front sheet above both back layers so reveal animations cannot change sheet ordering.
- Product cards opt into native details through a shortDescription field; keep prices and actions outside the disclosure so they remain visible and keyboard-accessible.
- Booster requests use a shared client/server Zod schema and a write-only public server function; private rows remain service-role-only so visitors cannot read submitted contacts or tasks.
- Steps opt into the shared MeetingDiagram through a data flag; its five stops derive from the methodology so both individual programs keep identical ordering without replacing their paragraphs.
