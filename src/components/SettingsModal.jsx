import { useEffect, useState } from 'react';
import { CloseIcon } from './Icons.jsx';

// Settings sheet: optional OpenAI-compatible API key, endpoint and model.
// The key lives only in this browser's localStorage. Offline mode is the default.
export default function SettingsModal({ open, onClose, settings, onSave }) {
  const [form, setForm] = useState(settings);
  useEffect(() => {
    if (open) setForm(settings);
  }, [open, settings]);

  // Close the sheet with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const live = Boolean(form.apiKey && form.apiKey.trim() && form.endpoint && form.endpoint.trim());

  const save = () => {
    onSave({
      apiKey: (form.apiKey || '').trim(),
      endpoint: (form.endpoint || '').trim(),
      model: (form.model || '').trim(),
    });
    onClose();
  };

  const clearKey = () => {
    onSave({ apiKey: '', endpoint: (form.endpoint || '').trim() || 'https://api.openai.com/v1', model: (form.model || '').trim() || 'gpt-4o-mini' });
    onClose();
  };

  return (
    <div className="overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Chat settings">
        <div className="sheet-handle" />
        <div className="row-between" style={{ marginBottom: 14 }}>
          <div>
            <div className="h3">Chat settings</div>
            <div className="small muted">Optional live model. The offline tutor is always on.</div>
          </div>
          <button className="iconbtn" onClick={onClose} aria-label="Close settings"><CloseIcon size={18} /></button>
        </div>

        <div className="stack">
          <div className="notice">
            <div>
              <strong>Key is optional.</strong> Leave it empty and the chat uses the free built-in AI when online, and the offline tutor when offline.
            </div>
          </div>

          <div className="field">
            <label className="label" htmlFor="set-key">API key</label>
            <input
              id="set-key"
              className="input"
              type="password"
              autoComplete="off"
              spellCheck="false"
              placeholder="sk-... (leave empty for offline mode)"
              value={form.apiKey || ''}
              onChange={(e) => set('apiKey', e.target.value)}
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="set-endpoint">Endpoint (OpenAI-compatible base URL)</label>
            <input
              id="set-endpoint"
              className="input"
              type="url"
              autoComplete="off"
              spellCheck="false"
              placeholder="https://api.openai.com/v1"
              value={form.endpoint || ''}
              onChange={(e) => set('endpoint', e.target.value)}
            />
            <div className="tiny faint">Works with any provider that accepts <code>/chat/completions</code>. A full URL ending in <code>/chat/completions</code> is also accepted.</div>
          </div>

          <div className="field">
            <label className="label" htmlFor="set-model">Model</label>
            <input
              id="set-model"
              className="input"
              type="text"
              autoComplete="off"
              spellCheck="false"
              placeholder="gpt-4o-mini"
              value={form.model || ''}
              onChange={(e) => set('model', e.target.value)}
            />
          </div>

          <div className="tiny faint">
            Status: {live ? 'Live model will be tried first. If the request fails, the offline tutor answers instead.' : 'Offline tutor only. Paste a key and endpoint to switch to a live model.'}
            {' '}The key is stored only in this browser and is never sent anywhere except the endpoint you enter.
          </div>

          <div className="btn-row">
            <button className="btn grow" onClick={save} disabled={(form.apiKey || '').trim() !== '' && !(form.endpoint || '').trim()}>
              {live ? 'Save and use live model' : 'Save'}
            </button>
            {(settings.apiKey || (form.apiKey || '').trim()) ? (
              <button className="btn ghost" onClick={clearKey}>Use offline only</button>
            ) : (
              <button className="btn ghost" onClick={onClose}>Close</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
