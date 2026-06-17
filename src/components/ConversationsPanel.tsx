import { useEffect, useState } from 'react';
import { DevicApiClient } from '@devicai/ui';

/**
 * Panel que lista las conversaciones de UN tenant concreto.
 *
 * Demuestra la separacion multitenant: cambiando `tenantId` se ven solo las
 * conversaciones de ese cliente. Usa el cliente de API directo de la libreria.
 */
export function ConversationsPanel({
  apiKey,
  baseUrl,
  assistantId,
  tenantId,
  refreshKey,
}: {
  apiKey: string;
  baseUrl: string;
  assistantId: string;
  tenantId: string;
  refreshKey: number;
}) {
  const [items, setItems] = useState<Array<{ chatUID: string; name?: string; creationTimestampMs: number }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const client = new DevicApiClient({ apiKey, baseUrl });
        const res = await client.listConversations(assistantId, {
          tenantId,
          offset: 0,
          limit: 20,
        });
        if (!cancelled) setItems(res.histories ?? []);
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'Error cargando conversaciones');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (apiKey && assistantId) load();
    return () => {
      cancelled = true;
    };
  }, [apiKey, baseUrl, assistantId, tenantId, refreshKey]);

  return (
    <div className="conversations">
      <h3>Conversaciones de «{tenantId}»</h3>
      {loading && <p className="muted">Cargando…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && items.length === 0 && (
        <p className="muted">Sin conversaciones todavía. Abre el chat y escribe algo.</p>
      )}
      <ul>
        {items.map((c) => (
          <li key={c.chatUID}>
            <span className="conv-name">{c.name || 'Conversación'}</span>
            <span className="muted"> · {new Date(c.creationTimestampMs).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
