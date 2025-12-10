import { Pointer, X } from "lucide-react";
import { ChevronDown } from "lucide-react";
import type { Settings } from "../App";
import { useState } from "react";
import { useEffect } from "react";
import * as Select from "@radix-ui/react-select";

interface SettingsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onChangeSettings: (s: Settings) => void;
}

export function SettingsOverlay({
  isOpen,
  onClose,
  settings,
  onChangeSettings,
}: SettingsOverlayProps) {
  if (!isOpen) return null;

  const [draft, setDraft] = useState(settings);

  useEffect(() => {
    setDraft(settings);
  }, [settings, isOpen]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Overlay Content */}
      <div className="relative w-full max-w-md m-6 rounded-3xl bg-slate-900 border border-slate-700/50 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          <h2 className="text-2xl">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800/50 transition-colors"
          >
            <X
             style={{cursor:"Pointer"}}
             className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Currency
            </label>

            <Select.Root
              value={draft.currency}
              onValueChange={(value) =>
                setDraft({
                  ...draft,
                  currency: value as Settings["currency"],
                })
              }
            >
              {/* The closed field */}
              <Select.Trigger
                style={{cursor:"Pointer"}}
                className="
           w-full px-4 py-3
           rounded-xl border border-violet-500/50
           bg-slate-800/80 text-slate-100
           flex items-center justify-between gap-2
           focus:outline-none focus:ring-2 focus:ring-violet-500/40
           not-first-of-type:   transition-all
               "
              >
                <Select.Value />
                <Select.Icon>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </Select.Icon>
              </Select.Trigger>

              {/* Dropdown panel */}
              <Select.Portal>
                <Select.Content
                  side="bottom"
                  align="start"
                  position="popper"
                  avoidCollisions={false}
                  sideOffset={6}
                  className="
             z-50 rounded-xl border border-violet-500/50
             bg-slate-900/95 text-slate-100
             shadow-2xl shadow-black/40
             overflow-hidden
                "
                >
                  <Select.Viewport className="p-1">
                    <Select.Item
                      value="USD"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer
              outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>USD ($)</Select.ItemText>
                    </Select.Item>

                    <Select.Item
                      value="EUR"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer
              outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>EUR (€)</Select.ItemText>
                    </Select.Item>

                    <Select.Item
                      value="GBP"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer
              outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>GBP (£)</Select.ItemText>
                    </Select.Item>

                    <Select.Item
                      value="JPY"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer
              outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>JPY (¥)</Select.ItemText>
                    </Select.Item>

                    <Select.Item
                      value="UAH"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer
              outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>UAH (₴)</Select.ItemText>
                    </Select.Item>
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Date Format
            </label>

            <Select.Root
              value={draft.dateFormat}
              onValueChange={(value) =>
                setDraft({
                  ...draft,
                  dateFormat: value as Settings["dateFormat"],
                })
              }
            >
              {/* Trigger */}
              <Select.Trigger
                style={{cursor:"Pointer"}}
                className="
        w-full px-4 py-3
        rounded-xl border border-violet-500/50
        bg-slate-800/80 text-slate-100
        flex items-center justify-between gap-2
        focus:outline-none focus:ring-2 focus:ring-violet-500/40
        transition-all
      "
              >
                <Select.Value />
                <Select.Icon>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </Select.Icon>
              </Select.Trigger>

              {/* Dropdown panel */}
              <Select.Portal>
                <Select.Content
                  side="bottom"
                  align="start"
                  position="popper"
                  avoidCollisions={false}
                  sideOffset={6}
                  className="
          z-50 rounded-xl border border-violet-500/50
          bg-slate-900/95 text-slate-100
          shadow-2xl shadow-black/40
          overflow-hidden
        "
                >
                  <Select.Viewport className="p-1">
                    <Select.Item
                      value="MM/DD/YYYY"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>MM/DD/YYYY</Select.ItemText>
                    </Select.Item>

                    <Select.Item
                      value="DD/MM/YYYY"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>DD/MM/YYYY</Select.ItemText>
                    </Select.Item>

                    <Select.Item
                      value="YYYY-MM-DD"
                      className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                    >
                      <Select.ItemText>YYYY-MM-DD</Select.ItemText>
                    </Select.Item>
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-3">
              Notifications
            </label>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
                <span>Email reminders</span>
                <button
                  style={{cursor:"Pointer"}}
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      emailReminders: !draft.emailReminders,
                    })
                  }
                  className={`
      relative w-12 h-6 rounded-full transition-colors
      ${
        draft.emailReminders
          ? "bg-linear-to-r from-violet-500 to-purple-500"
          : "bg-slate-600/70"
      }
    `}
                >
                  <div
                    className={`
        absolute top-0.5 w-5 h-5 rounded-full bg-white
        transition-transform duration-200
        ${draft.emailReminders ? "translate-x-6" : "translate-x-0.5"}
      `}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
                <span>Billing alerts</span>
                <button
                  style={{cursor:"Pointer"}}
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      billingAlerts: !draft.billingAlerts,
                    })
                  }
                  className={`
      relative w-12 h-6 rounded-full transition-colors
      ${
        draft.billingAlerts
          ? "bg-linear-to-r from-violet-500 to-purple-500"
          : "bg-slate-600/70"
      }
    `}
                >
                  <div
                    className={`
        absolute top-0.5 w-5 h-5 rounded-full bg-white
        transition-transform duration-200
        ${draft.billingAlerts ? "translate-x-6" : "translate-x-0.5"}
      `}
                  />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Reminder Days Before
            </label>

            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={30}
                value={draft.reminderDays}
                onChange={(e) => {
                  const raw = Number(e.target.value);
                  const clamped = Math.min(
                    30,
                    Math.max(1, isNaN(raw) ? 1 : raw)
                  );
                  setDraft({ ...draft, reminderDays: clamped });
                }}
                className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 
                 focus:border-violet-500/50 focus:outline-none focus:ring-2 
                 focus:ring-violet-500/20 transition-all"
              />

              <div className="flex flex-col gap-1">
                <button
                  style={{cursor:"Pointer"}}
                  type="button"
                  onClick={() => {
                    const next = Math.min(30, draft.reminderDays + 1);
                    setDraft({ ...draft, reminderDays: next });
                  }}
                  className="w-8 h-6 rounded-lg bg-linear-to-r from-violet-500 to-purple-500
                   flex items-center justify-center text-xs text-white
                   hover:from-violet-600 hover:to-purple-600 transition-colors"
                >
                  +
                </button>
                <button
                  style={{cursor:"Pointer"}}
                  type="button"
                  onClick={() => {
                    const next = Math.max(1, draft.reminderDays - 1);
                    setDraft({ ...draft, reminderDays: next });
                  }}
                  className="w-8 h-6 rounded-lg bg-slate-700/70
                   flex items-center justify-center text-xs text-slate-100
                   hover:bg-slate-600/80 transition-colors"
                >
                  −
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-700/50 flex gap-3">
          <button
            style={{cursor:"Pointer"}}
            onClick={onClose}
            className="flex-1 px-6 py-3 rounded-full bg-slate-700/50 hover:bg-slate-600/50 transition-colors"
          >
            Cancel
          </button>
          <button
            style={{cursor:"Pointer"}}
            onClick={() => {
              onChangeSettings(draft);
              onClose();
            }}
            className="flex-1 px-6 py-3 rounded-full bg-linear-to-r
            from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
