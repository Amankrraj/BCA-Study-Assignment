import { useState } from 'react';
import Logo from './Logo.jsx';

// One-time welcome form. It is shown only when this device has no saved user.
export default function UserGate({ onSave }) {
  const [form, setForm] = useState({ name: '', college: '', age: '' });
  const [error, setError] = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const college = form.college.trim();
    const age = Number(form.age);
    if (name.length < 2) return setError('Please enter your name.');
    if (college.length < 2) return setError('Please enter your college name.');
    if (!Number.isInteger(age) || age < 10 || age > 100) return setError('Please enter a valid age.');
    onSave({ name, college, age });
  };

  return (
    <div className="overlay gate-overlay">
      <form className="gate" onSubmit={submit} role="dialog" aria-modal="true" aria-label="Welcome">
        <div className="row" style={{ gap: 12 }}>
          <div className="brand-logo"><Logo size={31} /></div>
          <div style={{ minWidth: 0 }}>
            <div className="h3">Welcome to BCA Study Assignment</div>
            <div className="tiny muted">Tell us about you. We ask only once on this device.</div>
          </div>
        </div>

        <div className="stack" style={{ marginTop: 16 }}>
          <div className="field">
            <label className="label" htmlFor="u-name">Your name</label>
            <input
              id="u-name"
              className="input"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="e.g. Aman Kumar"
              maxLength={60}
              autoComplete="name"
              autoFocus
            />
          </div>
          <div className="field">
            <label className="label" htmlFor="u-college">College</label>
            <input
              id="u-college"
              className="input"
              value={form.college}
              onChange={(e) => set('college', e.target.value)}
              placeholder="e.g. Sanskrit University"
              maxLength={80}
              autoComplete="organization"
            />
          </div>
          <div className="field">
            <label className="label" htmlFor="u-age">Age</label>
            <input
              id="u-age"
              className="input"
              type="number"
              inputMode="numeric"
              min={10}
              max={100}
              value={form.age}
              onChange={(e) => set('age', e.target.value)}
              placeholder="e.g. 19"
            />
          </div>
          {error && <div className="tiny gate-error">{error}</div>}
          <button type="submit" className="btn block">Start studying</button>
          <div className="tiny faint">
            Your name, college and age are saved on this device and added to our user table. You will not be asked again on this device.
          </div>
        </div>
      </form>
    </div>
  );
}
