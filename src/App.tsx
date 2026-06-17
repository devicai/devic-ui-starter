import { useMemo, useState } from "react";
import { DevicProvider, ChatDrawer } from "@devicai/ui";
import { buildFrontTools } from "./tools/frontTools";
import { ConversationsPanel } from "./components/ConversationsPanel";

const API_KEY = import.meta.env.VITE_DEVIC_API_KEY;
const ASSISTANT_ID = import.meta.env.VITE_DEVIC_ASSISTANT_ID;
const BASE_URL = import.meta.env.VITE_DEVIC_BASE_URL ?? "https://api.devic.ai";

// Tenants de ejemplo de Aurora Retail (ver dataset/aurora-retail.md)
const TENANTS = [
  { id: "acme", label: "ACME Tiendas (Enterprise)" },
  { id: "globex", label: "Globex Markets (Pro)" },
  { id: "initech", label: "Initech Convenience (Starter)" },
];

export function App() {
  const [tenantId, setTenantId] = useState(TENANTS[0].id);
  const [accent, setAccent] = useState("#6366f1"); // TODO (paso 2): juega con el tema
  const [refreshKey, setRefreshKey] = useState(0);

  // TODO (paso 3): herramientas de FRONT. Combinan con las del MCP del Ejercicio 1.
  const frontTools = useMemo(
    () => buildFrontTools({ onApplyTheme: (color) => setAccent(color) }),
    [],
  );

  const configured = API_KEY && ASSISTANT_ID && !API_KEY.includes("xxxx");

  return (
    <DevicProvider
      apiKey={API_KEY}
      baseUrl={BASE_URL}
      // Multitenant: identificamos al cliente actual. Cambialo desde el selector.
      tenantId={tenantId}
      tenantMetadata={{ portal: "aurora-portal", plan: tenantId }}
    >
      {/* El color de acento se aplica via CSS var --devic-primary (paso 2) y a la propia pagina */}
      <div
        className="app"
        style={{
          ["--devic-primary" as any]: accent,
          ["--accent" as any]: accent,
        }}
      >
        <header className="topbar">
          <div className="brand">
            <span className="logo" />
            <strong>Aurora Portal</strong>
          </div>
          <div className="tenant-switch">
            <label>Cliente (tenant):&nbsp;</label>
            <select
              value={tenantId}
              onChange={(e) => {
                setTenantId(e.target.value);
                setRefreshKey((k) => k + 1);
              }}
            >
              {TENANTS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </header>

        <main className="content">
          <section className="hero">
            <h1>Panel de {TENANTS.find((t) => t.id === tenantId)?.label}</h1>
            <p className="muted">
              Esta es una app de ejemplo. El asistente de Devic está integrado
              abajo a la derecha. Prueba a pedirle datos (MCP del Ej. 1), o «pon
              el portal en verde» (herramienta de front <code>apply_theme</code>
              ).
            </p>

            {!configured && (
              <div className="warn">
                ⚠️ Configura <code>.env</code> (<code>VITE_DEVIC_API_KEY</code>{" "}
                y <code>VITE_DEVIC_ASSISTANT_ID</code>) y reinicia{" "}
                <code>npm run dev</code>.
              </div>
            )}
          </section>

          <section className="grid">
            <div className="card">
              <h3>Personalización</h3>
              <p className="muted">Color de acento (paso 2):</p>
              <input
                type="color"
                value={/^#/.test(accent) ? accent : "#6366f1"}
                onChange={(e) => setAccent(e.target.value)}
              />
            </div>

            <div className="card">
              {/* Paso 4: conversaciones por tenant */}
              {configured ? (
                <ConversationsPanel
                  apiKey={API_KEY}
                  baseUrl={BASE_URL}
                  assistantId={ASSISTANT_ID}
                  tenantId={tenantId}
                  refreshKey={refreshKey}
                />
              ) : (
                <p className="muted">
                  Configura <code>.env</code> para ver conversaciones.
                </p>
              )}
            </div>
          </section>
        </main>

        {/* Paso 1: el ChatDrawer ya esta montado. Hereda apiKey/tenantId del provider. */}
        {configured && (
          <ChatDrawer
            assistantId={ASSISTANT_ID}
            // Paso 3: herramientas de front (se combinan con las del MCP)
            modelInterfaceTools={frontTools}
            options={{
              enableSpeechToText: true,
              position: "right",
              defaultOpen: true,
              welcomeMessage:
                "¡Hola! Soy el asistente de Aurora. ¿En qué te ayudo?",
              suggestedMessages: [
                "Pon el portal en verde",
                "Datos de México para abrir tienda",
                "¿En qué página estoy?",
              ],
              // Paso 2: tematizacion rapida via la opcion color
              color: accent,
            }}
            onChatCreated={() => setRefreshKey((k) => k + 1)}
            onToolCall={(toolName) => console.log("[tool]", toolName)}
          />
        )}
      </div>
    </DevicProvider>
  );
}
