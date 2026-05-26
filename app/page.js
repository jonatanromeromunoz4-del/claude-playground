"use client";
import { useState } from "react";

const MODELS = [
  { id: "claude-sonnet-4-20250514", label: "Claude Sonnet 4" },
  { id: "claude-opus-4-20250514", label: "Claude Opus 4" },
  { id: "claude-haiku-4-5-20251001", label: "Claude Haiku 4.5" },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [system, setSystem] = useState("");
  const [temperature, setTemperature] = useState(1);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [model, setModel] = useState(MODELS[0].id);
  const [response, setResponse] = useState("");
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit() {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setResponse("");
    setUsage(null);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, system, temperature, maxTokens, model }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResponse(data.text);
        setUsage(data.usage);
      }
    } catch (e) {
      setError("Error de conexión. Revisa tu configuración.");
    }
    setLoading(false);
  }

  function handleCopy() {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleKeyDown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") handleSubmit();
  }

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a0a;
          --surface: #111111;
          --surface2: #1a1a1a;
          --border: #2a2a2a;
          --border-bright: #3a3a3a;
          --accent: #e8ff47;
          --accent-dim: rgba(232, 255, 71, 0.12);
          --text: #f0f0f0;
          --text-muted: #666;
          --text-dim: #999;
          --red: #ff4747;
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'JetBrains Mono', monospace;
          min-height: 100vh;
          overflow-x: hidden;
        }

        .grid-bg {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(232,255,71,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,255,71,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
          z-index: 0;
        }

        .wrapper {
          position: relative;
          z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px 60px;
        }

        header {
          padding: 32px 0 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
          margin-bottom: 32px;
        }

        .logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 18px;
          letter-spacing: -0.5px;
          color: var(--text);
        }

        .logo span {
          color: var(--accent);
        }

        .badge {
          font-size: 11px;
          color: var(--accent);
          border: 1px solid rgba(232,255,71,0.3);
          padding: 3px 10px;
          border-radius: 100px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 20px;
          align-items: start;
        }

        @media (max-width: 768px) {
          .layout { grid-template-columns: 1fr; }
        }

        .panel {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 20px;
        }

        .panel-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 20px;
        }

        .field { margin-bottom: 20px; }

        label {
          display: block;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 8px;
        }

        select {
          width: 100%;
          background: var(--surface2);
          border: 1px solid var(--border);
          color: var(--text);
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          padding: 10px 12px;
          border-radius: 8px;
          outline: none;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
        }

        select:focus { border-color: var(--accent); }

        .slider-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .slider-value {
          font-size: 13px;
          color: var(--accent);
          font-weight: 500;
          min-width: 40px;
          text-align: right;
        }

        input[type="range"] {
          width: 100%;
          -webkit-appearance: none;
          height: 3px;
          background: var(--border);
          border-radius: 2px;
          outline: none;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          background: var(--accent);
          border-radius: 50%;
          cursor: pointer;
          transition: transform 0.15s;
        }

        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.3);
        }

        .range-labels {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .right-panel { display: flex; flex-direction: column; gap: 16px; }

        textarea {
          width: 100%;
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--text);
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          line-height: 1.6;
          padding: 14px;
          resize: vertical;
          outline: none;
          transition: border-color 0.2s;
        }

        textarea:focus { border-color: var(--accent); }
        textarea::placeholder { color: var(--text-muted); }

        .prompt-panel { position: relative; }

        .prompt-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 10px;
        }

        .hint {
          font-size: 11px;
          color: var(--text-muted);
        }

        .hint kbd {
          background: var(--surface2);
          border: 1px solid var(--border-bright);
          border-radius: 4px;
          padding: 1px 6px;
          font-family: inherit;
          font-size: 10px;
        }

        button.send {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--accent);
          color: #000;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.5px;
          border: none;
          border-radius: 8px;
          padding: 10px 22px;
          cursor: pointer;
          transition: all 0.2s;
        }

        button.send:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 20px rgba(232,255,71,0.25);
        }

        button.send:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(0,0,0,0.2);
          border-top-color: #000;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .response-panel { animation: fadeIn 0.4s ease; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .response-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        button.copy {
          background: var(--surface2);
          border: 1px solid var(--border);
          color: var(--text-dim);
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          padding: 5px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.15s;
        }

        button.copy:hover { border-color: var(--accent); color: var(--accent); }

        .response-text {
          font-size: 13px;
          line-height: 1.8;
          color: var(--text-dim);
          white-space: pre-wrap;
          word-break: break-word;
        }

        .usage-bar {
          display: flex;
          gap: 16px;
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid var(--border);
        }

        .usage-item {
          font-size: 11px;
          color: var(--text-muted);
        }

        .usage-item span { color: var(--accent); margin-right: 4px; }

        .error-panel {
          border: 1px solid rgba(255,71,71,0.3);
          background: rgba(255,71,71,0.05);
          border-radius: 8px;
          padding: 14px;
          font-size: 13px;
          color: var(--red);
        }

        .divider {
          width: 100%;
          height: 1px;
          background: var(--border);
          margin: 4px 0 16px;
        }
      `}</style>

      <div className="grid-bg" />
      <div className="wrapper">
        <header>
          <div className="logo">claude <span>playground</span></div>
          <div className="badge">v1.0</div>
        </header>

        <div className="layout">
          {/* LEFT: Controls */}
          <div className="panel">
            <div className="panel-title">Parámetros</div>

            <div className="field">
              <label>Modelo</label>
              <select value={model} onChange={e => setModel(e.target.value)}>
                {MODELS.map(m => (
                  <option key={m.id} value={m.id}>{m.label}</option>
                ))}
              </select>
            </div>

            <div className="divider" />

            <div className="field">
              <div className="slider-row">
                <label style={{ margin: 0 }}>Temperatura</label>
                <div className="slider-value">{temperature.toFixed(2)}</div>
              </div>
              <input type="range" min={0} max={1} step={0.01}
                value={temperature} onChange={e => setTemperature(Number(e.target.value))} />
              <div className="range-labels"><span>Preciso</span><span>Creativo</span></div>
            </div>

            <div className="field">
              <div className="slider-row">
                <label style={{ margin: 0 }}>Max Tokens</label>
                <div className="slider-value">{maxTokens}</div>
              </div>
              <input type="range" min={100} max={4096} step={100}
                value={maxTokens} onChange={e => setMaxTokens(Number(e.target.value))} />
              <div className="range-labels"><span>100</span><span>4096</span></div>
            </div>
          </div>

          {/* RIGHT: Prompts + Response */}
          <div className="right-panel">
            <div className="panel">
              <div className="panel-title">System Prompt</div>
              <textarea rows={3} placeholder="Eres un asistente útil y conciso..."
                value={system} onChange={e => setSystem(e.target.value)} />
            </div>

            <div className="panel prompt-panel">
              <div className="panel-title">User Prompt</div>
              <textarea rows={6}
                placeholder="Escribe tu mensaje aquí..."
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <div className="prompt-footer">
                <div className="hint">
                  <kbd>⌘</kbd> + <kbd>↵</kbd> para enviar
                </div>
                <button className="send" onClick={handleSubmit} disabled={loading || !prompt.trim()}>
                  {loading ? <><div className="spinner" /> Generando...</> : <>Enviar ↗</>}
                </button>
              </div>
            </div>

            {error && (
              <div className="error-panel">⚠ {error}</div>
            )}

            {response && (
              <div className="panel response-panel">
                <div className="response-header">
                  <div className="panel-title" style={{ margin: 0 }}>Respuesta</div>
                  <button className="copy" onClick={handleCopy}>
                    {copied ? "✓ Copiado" : "Copiar"}
                  </button>
                </div>
                <div className="response-text">{response}</div>
                {usage && (
                  <div className="usage-bar">
                    <div className="usage-item"><span>↑</span>{usage.input_tokens} tokens entrada</div>
                    <div className="usage-item"><span>↓</span>{usage.output_tokens} tokens salida</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
