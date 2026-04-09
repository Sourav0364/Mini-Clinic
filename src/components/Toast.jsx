import { useState, useEffect } from 'react';
import './Toast.css';

let listeners = [];
let toasts = [];

function notify() { listeners.forEach((fn) => fn([...toasts])); }

export function showToast(message, type = 'success') {
  const id = Date.now();
  toasts.push({ id, message, type });
  notify();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    notify();
  }, 3000);
}

export function Toast() {
  const [list, setList] = useState([]);
  useEffect(() => {
    listeners.push(setList);
    return () => { listeners = listeners.filter((l) => l !== setList); };
  }, []);

  return (
    <div className="toast-wrap">
      {list.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.type === 'success' ? '✓' : '✕'} {t.message}
        </div>
      ))}
    </div>
  );
}
