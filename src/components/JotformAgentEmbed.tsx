import { useEffect } from 'react';

const JOTFORM_SCRIPT_SRC =
  'https://cdn.jotfor.ms/agent/embedjs/01a293592e28700083eae13ee8f558b89baf/embed.js';
const JOTFORM_SCRIPT_ID = 'jotform-ai-agent-embed';

/**
 * Loads the Jotform AI Agent embed script exactly once on the client,
 * guarded against React StrictMode / HMR duplicate injection.
 */
export function JotformAgentEmbed() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (
      document.getElementById(JOTFORM_SCRIPT_ID) ||
      document.querySelector(`script[src="${JOTFORM_SCRIPT_SRC}"]`)
    ) {
      return;
    }

    const script = document.createElement('script');
    script.id = JOTFORM_SCRIPT_ID;
    script.src = JOTFORM_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
}
