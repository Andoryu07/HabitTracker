import { exportData } from './store.js';
import { isNative, shareBackupFile } from './native.js';

function fileName() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `good-hq-backup-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
}

// Android app: share sheet. Browser: a normal file download.
export async function saveBackupFile() {
  if (isNative) {
    await shareBackupFile(fileName(), exportData());
    return 'Backup ready';
  }
  const blob = new Blob([exportData()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName();
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return 'Backup file saved';
}

export async function copyBackupCode() {
  const text = exportData();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  return 'Backup copied to clipboard';
}

export function readFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsText(file);
  });
}
