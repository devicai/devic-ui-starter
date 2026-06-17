# Aurora Portal — Starter de `@devicai/ui`

App React (Vite + TypeScript) de ejemplo para la formación de Devic. Ya trae integrado el `DevicProvider` y el `ChatDrawer`. Tu trabajo en la sesión es completar 4 pasos cortos (marcados con `TODO` en `src/App.tsx`).

## Arranque

```bash
npm install
cp .env.example .env     # rellena VITE_DEVIC_API_KEY y VITE_DEVIC_ASSISTANT_ID
npm run dev              # abre http://localhost:5173
```

> Usa el **assistant identifier** del Ejercicio 1 (o el que indique el facilitador) y la **API key de la cuenta de formación**.

## Los 4 pasos (hands-on)

1. **Conectar el chat** — ya está montado: `DevicProvider` + `ChatDrawer` en `src/App.tsx`. Solo configura `.env`.
2. **Cambiar estilos** — usa el selector de color del portal y observa cómo cambia el acento (`options.color` y la CSS var `--devic-primary`). Prueba otros valores en `src/styles.css`.
3. **Herramienta de front** — `src/tools/frontTools.ts` define `apply_theme` y `get_current_page`. Pídele al chat «pon el portal en verde»: el modelo llama a la tool de **front** (se ejecuta en el navegador) y combina con las tools del **MCP** del Ej. 1.
4. **Conversaciones por tenant** — cambia el cliente en el selector superior y mira cómo `ConversationsPanel` lista solo las conversaciones de ese `tenantId` (`client.listConversations`).

## Estructura

```
src/
  App.tsx                  # Provider + ChatDrawer + tenant switch + tema (TODOs aqui)
  main.tsx                 # entrypoint + import de estilos de @devicai/ui
  styles.css               # estilos del portal
  tools/frontTools.ts      # herramientas de FRONT (model interface tools)
  components/ConversationsPanel.tsx  # conversaciones por tenant
```

## Nota de seguridad

Esta app pone la API key en el frontend **solo para la formación**. En un producto real, no expongas una API key sensible en el navegador: pásala por un backend/proxy y aplica **límites de consumo por tenant** desde la sección de Tenants de la plataforma Devic.

> El fichero `.env` (con tu API key) está en `.gitignore` y **no debe subirse**. Parte de `.env.example`.
