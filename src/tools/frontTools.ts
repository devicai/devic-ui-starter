import type { ModelInterfaceTool } from '@devicai/ui';

/**
 * Herramientas de FRONT (Model Interface Protocol).
 *
 * A diferencia de las herramientas de un MCP (que se ejecutan en el backend de Devic),
 * estas se ejecutan EN EL NAVEGADOR del usuario. El modelo decide llamarlas y el
 * resultado (o la accion en la UI) ocurre en tu app React.
 *
 * En la sesion se combinan con las herramientas del MCP del Ejercicio 1: un mismo
 * asistente puede, en una conversacion, llamar a una tool de backend (datos de pais)
 * y a una tool de front (aplicar un tema / leer la pagina actual).
 */
export function buildFrontTools(opts: {
  onApplyTheme: (color: string) => void;
}): ModelInterfaceTool[] {
  return [
    {
      // Tool de front #1: cambia el color de acento del portal en vivo.
      toolName: 'apply_theme',
      schema: {
        type: 'function',
        function: {
          name: 'apply_theme',
          description:
            'Cambia el color de acento (tema) del portal de Aurora. Util cuando el usuario pide "ponlo en azul/verde/...".',
          parameters: {
            type: 'object',
            properties: {
              color: {
                type: 'string',
                description:
                  'Color CSS de acento, p. ej. "#6366f1", "teal", "rgb(220,38,38)".',
              },
            },
            required: ['color'],
          },
        },
      },
      callback: async ({ color }: { color: string }) => {
        opts.onApplyTheme(color);
        return { success: true, appliedColor: color };
      },
    },
    {
      // Tool de front #2: lee el contexto de la pagina actual.
      toolName: 'get_current_page',
      schema: {
        type: 'function',
        function: {
          name: 'get_current_page',
          description: 'Devuelve la URL y el titulo de la pagina actual del portal.',
          parameters: { type: 'object', properties: {} },
        },
      },
      callback: async () => ({
        url: window.location.href,
        title: document.title,
        pathname: window.location.pathname,
      }),
    },
  ];
}
