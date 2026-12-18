import { useEffect } from 'react';
import { PALETTES, FONTS, TEXT_SIZES, LOOK_PRESETS, DEFAULT_CUSTOM } from '../lib/theme.js';
import { CloseIcon, CheckIcon } from './Icons.jsx';

function Slider({ id, label, value, min, max, unit, onChange, disabled }) {
  return (
    <div className="field">
      <div className="row-between">
        <label className="label" htmlFor={id}>{label}</label>
        <span className="tiny strong muted">{value}{unit}</span>
      </div>
      <input
        id={id}
        className="range"
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

// Bottom sheet to change theme, color, font and glass.
export default function ThemePanel({ theme, setTheme, custom, setCustom, onClose }) {
  const c = { ...DEFAULT_CUSTOM, ...(custom || {}) };
  const set = (patch) => setCustom((prev) => ({ ...DEFAULT_CUSTOM, ...(prev || {}), ...patch }));
  const applyPreset = (preset) => {
    setTheme(preset.theme);
    setCustom({ ...DEFAULT_CUSTOM, ...preset.custom });
  };
  const isPresetActive = (preset) =>
    theme === preset.theme && Object.keys(DEFAULT_CUSTOM).every((k) => c[k] === preset.custom[k]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Customize look">
        <div className="sheet-handle" />
        <div className="row-between panel-head">
          <div>
            <div className="h3">Customize</div>
            <div className="tiny faint">Your choice is saved on this device.</div>
          </div>
          <button type="button" className="iconbtn" onClick={onClose} aria-label="Close customize panel">
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="stack-lg" style={{ marginTop: 16 }}>
          <div className="field">
            <div className="row-between">
              <span className="label">Look presets</span>
              <span className="tiny faint">One tap</span>
            </div>
            <div className="preset-grid" role="group" aria-label="Look presets">
              {LOOK_PRESETS.map((preset) => {
                const active = isPresetActive(preset);
                const pal = PALETTES.find((p) => p.id === preset.custom.palette) || PALETTES[0];
                const dark = preset.theme === 'dark';
                const brand = dark ? pal.dark : pal.light;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    className={'preset' + (active ? ' active' : '')}
                    onClick={() => applyPreset(preset)}
                    aria-pressed={active}
                  >
                    <span
                      className="preset-thumb"
                      style={{ background: dark ? '#101114' : '#f5f4ef', color: dark ? '#f2f3f6' : '#1b1b1d' }}
                      aria-hidden="true"
                    >
                      <span className="preset-thumb-bar" style={{ background: dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.08)' }}>
                        <span className="preset-thumb-dot" style={{ background: brand }} />
                        <span className="preset-thumb-line" style={{ background: brand, opacity: 0.55 }} />
                      </span>
                      <span className="preset-thumb-body">
                        <span className="preset-thumb-line" style={{ background: 'currentColor', opacity: 0.28, width: '72%' }} />
                        <span className="preset-thumb-line" style={{ background: 'currentColor', opacity: 0.18, width: '52%' }} />
                        <span className="preset-thumb-pill" style={{ background: brand }} />
                      </span>
                    </span>
                    <span className="preset-name">
                      {preset.name}
                      {active && <CheckIcon size={13} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="label">Appearance</span>
            <div className="segmented" role="group" aria-label="Appearance">
              <button type="button" className={theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')}>Light</button>
              <button type="button" className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')}>Dark</button>
            </div>
          </div>

          <div className="field">
            <span className="label">Theme color</span>
            <div className="swatch-grid" role="group" aria-label="Theme color">
              {PALETTES.map((p) => {
                const active = c.palette === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={'swatch' + (active ? ' active' : '')}
                    onClick={() => set({ palette: p.id })}
                    aria-pressed={active}
                  >
                    <span className="swatch-dot" style={{ background: `linear-gradient(135deg, ${p.light}, ${p.dark})` }}>
                      {active && <CheckIcon size={13} />}
                    </span>
                    <span className="swatch-name">{p.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="label">Font</span>
            <div className="font-grid" role="group" aria-label="Font">
              {FONTS.map((f) => {
                const active = c.font === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    className={'font-card' + (active ? ' active' : '')}
                    style={{ fontFamily: f.stack }}
                    onClick={() => set({ font: f.id })}
                    aria-pressed={active}
                  >
                    <span className="font-sample">{f.sample}</span>
                    <span className="font-name">{f.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="segmented" role="group" aria-label="Text size" style={{ marginTop: 8 }}>
              {TEXT_SIZES.map((s) => (
                <button key={s.id} type="button" className={c.size === s.id ? 'active' : ''} onClick={() => set({ size: s.id })}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="row-between">
              <div>
                <span className="label">Glass effect</span>
                <div className="tiny faint">Soft blur on the top bar, bottom bar and chat box.</div>
              </div>
              <button
                type="button"
                className={'switch' + (c.glass ? ' on' : '')}
                role="switch"
                aria-checked={c.glass}
                aria-label="Glass effect"
                onClick={() => set({ glass: !c.glass })}
              >
                <span className="switch-knob" />
              </button>
            </div>
            <div className="glass-preview" aria-hidden="true">
              <span className="glass-preview-blob b1" />
              <span className="glass-preview-blob b2" />
              <span className="glass-preview-chip">Glass preview</span>
            </div>
            <Slider id="glass-blur" label="Blur" value={c.blur} min={4} max={40} unit="px" disabled={!c.glass} onChange={(v) => set({ blur: v })} />
            <Slider id="glass-strength" label="Strength" value={c.strength} min={25} max={90} unit="%" disabled={!c.glass} onChange={(v) => set({ strength: v })} />
          </div>

          <div className="row-between">
            <button type="button" className="btn ghost sm" onClick={() => setCustom({ ...DEFAULT_CUSTOM })}>Reset look</button>
            <button type="button" className="btn sm" onClick={onClose}>Done</button>
          </div>
        </div>
      </div>
    </div>
  );
}
