import { useState, useRef } from 'react';
import { useAuth } from '@/app/providers/AuthProvider';
import { addSettingsChange } from '@/mockApi/settingsChanges';
import { pushAuditLog } from '@/mockApi/audit';

const defaultRules = {
  defaultAnonymity: 'FULLY_ANONYMOUS',
  minPeerReviewers: 3,
  allowLateSubmission: false,
  riskAlertNotifySuperAdmin: true,
};

const SETTING_LABELS: Record<keyof typeof defaultRules, string> = {
  defaultAnonymity: 'Default anonymity',
  minPeerReviewers: 'Min peer reviewers',
  allowLateSubmission: 'Allow late submission',
  riskAlertNotifySuperAdmin: 'Notify on risk keyword detection',
};

export function SystemRulesPage() {
  const { userName, role } = useAuth();
  const [rules, setRules] = useState(defaultRules);
  const lastSavedRef = useRef({ ...defaultRules });

  const handleSave = () => {
    const prev = lastSavedRef.current;
    const user = userName || 'Super Admin';
    const actorRole = role || 'SUPER_ADMIN';

    (Object.keys(rules) as (keyof typeof rules)[]).forEach((key) => {
      const oldVal = String(prev[key]);
      const newVal = String(rules[key]);
      if (oldVal === newVal) return;
      const settingLabel = SETTING_LABELS[key];
      addSettingsChange({ user, setting: settingLabel, oldValue: oldVal, newValue: newVal });
      pushAuditLog({
        action: 'CHANGE_SETTINGS',
        actor: user,
        actorRole,
        targetType: 'Settings',
        targetId: key,
        timestamp: new Date().toISOString(),
        details: `${settingLabel}: ${oldVal} → ${newVal}`,
      });
    });

    lastSavedRef.current = { ...rules };
  };

  return (
    <div className="p-6 lg:p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-2">Configure System Rules</h1>
      <p className="text-slate-400 mb-8">
        These settings apply across the platform.
      </p>

      <div className="space-y-6">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <label className="block text-sm font-medium text-slate-300 mb-2">Default anonymity for new cycles</label>
          <select
            value={rules.defaultAnonymity}
            onChange={(e) => setRules((r) => ({ ...r, defaultAnonymity: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
          >
            <option value="FULLY_ANONYMOUS">Fully Anonymous</option>
            <option value="SEMI_ANONYMOUS">Semi Anonymous</option>
            <option value="TRANSPARENT">Transparent</option>
          </select>
        </div>

        <div className="rounded-xl bg-slate-800/60 border border-slate-700 p-4">
          <label className="block text-sm font-medium text-slate-300 mb-2">Min peer reviewers</label>
          <p className="text-slate-500 text-xs mb-1">If fewer than 3 peer responses, peer section is hidden and peer ratings are excluded from the employee report (system-enforced — cannot be overridden).</p>
          <input
            type="number"
            min={1}
            max={10}
            value={rules.minPeerReviewers}
            onChange={(e) => setRules((r) => ({ ...r, minPeerReviewers: Number(e.target.value) }))}
            className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-white"
          />
        </div>

        <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/60 border border-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={rules.allowLateSubmission}
            onChange={(e) => setRules((r) => ({ ...r, allowLateSubmission: e.target.checked }))}
            className="rounded border-slate-600 bg-slate-700 text-indigo-500"
          />
          <span className="text-slate-300">Allow late submission after cycle end</span>
        </label>

        <label className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/60 border border-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={rules.riskAlertNotifySuperAdmin}
            onChange={(e) => setRules((r) => ({ ...r, riskAlertNotifySuperAdmin: e.target.checked }))}
            className="rounded border-slate-600 bg-slate-700 text-indigo-500"
          />
          <span className="text-slate-300">Notify Super Admin on risk keyword detection</span>
        </label>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="mt-8 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
      >
        Save rules
      </button>
    </div>
  );
}
