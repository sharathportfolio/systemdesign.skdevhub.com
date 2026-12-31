'use client';
import { useWorkspace } from '@/stores/workspace.store';
export function migrateLegacyPreferences() { try {
    if (localStorage.getItem('systemcraft-modular-workspace'))
        return;
    const inputs = JSON.parse(localStorage.getItem('sc-calc-v3') || '[]');
    if (Array.isArray(inputs))
        inputs.slice(0, 24).forEach((v, i) => { if (v && typeof v === 'object')
            useWorkspace.getState().setInputs(i, v); });
    const width = Number(localStorage.getItem('sc-width'));
    if (width > 0)
        useWorkspace.getState().setWidth(width);
}
catch { /* An invalid previous local state should not prevent the app loading. */ } }
