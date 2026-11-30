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

## Imported website
- Keep imported page markup and interaction repairs inside their route files, retaining captured CSS and local assets, to preserve source structure and cascade.

- Apply the user-directed glass theme through a separate shared stylesheet after captured page styles so imported structure stays intact.
- Keep the core's Three.js renderer inside the imported home route with dynamic imports in an effect, disposal on unmount, and ResizeObserver sizing; this preserves SSR and captured structure.
- Mount the app-only robotics cursor in the shared root, disabling it on coarse pointers; this keeps it consistent across retained pages and dialogs.
- Keep site-wide presentation motion in the root's pathname-scoped effect and shared glass stylesheet, using delegated pointer events and observers with cleanup and reduced-motion guards; this preserves imported controls without per-page rewrites.
- Render the shared node network on a pointer-transparent viewport canvas below a shared content stacking layer, with translucent section backgrounds, capped node count and reduced-motion handling; this keeps nodes visible without drawing over photos, text or dialogs.
- Keep Drive Lab game rules in a browser-independent module and imported game markup in its route; this makes pickup, carrying, and release testable while retaining the original control panels.
