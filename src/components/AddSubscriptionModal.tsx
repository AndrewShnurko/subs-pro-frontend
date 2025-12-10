import { useState } from "react";
import { ChevronDown } from "lucide-react";
import * as Select from "@radix-ui/react-select";
import { X } from "lucide-react";
import type { Subscription } from "../App";
import type { FormEvent } from "react";

interface AddSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "add" | "edit";
  initialData?: Subscription;
  onAdd: (subscription: Omit<Subscription, "id">) => void;
  onUpdate?: (subscription: Omit<Subscription, "id">) => void;
}

const predefinedColors = [
  "from-red-500 to-red-600",
  "from-blue-500 to-blue-600",
  "from-green-500 to-green-600",
  "from-yellow-500 to-yellow-600",
  "from-purple-500 to-purple-600",
  "from-pink-500 to-pink-600",
  "from-indigo-500 to-indigo-600",
  "from-orange-500 to-orange-600",
  "from-teal-500 to-teal-600",
  "from-cyan-500 to-cyan-600",
];

const categories = [
  "Entertainment",
  "Music",
  "Productivity",
  "Development",
  "Cloud Storage",
  "Gaming",
  "Fitness",
  "News",
  "Education",
  "Other",
];

export function AddSubscriptionModal({
  isOpen,
  onClose,
  onAdd,
}: AddSubscriptionModalProps) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [nextBilling, setNextBilling] = useState("");
  const [category, setCategory] = useState("Entertainment");
  const [selectedColor, setSelectedColor] = useState(predefinedColors[0]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!name || !cost || !nextBilling) return;

    onAdd({
      name,
      cost: parseFloat(cost),
      billingCycle,
      nextBilling,
      category,
      color: selectedColor,
    });

    // Reset form
    setName("");
    setCost("");
    setBillingCycle("monthly");
    setNextBilling("");
    setCategory("Entertainment");
    setSelectedColor(predefinedColors[0]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg m-6 rounded-3xl bg-slate-900 border border-slate-700/50 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
          <h2 className="text-2xl">Add Subscription</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800/50 transition-colors"
          >
            <X 
            style={{ cursor: "pointer" }}
            className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Service Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
              placeholder="Netflix, Spotify, etc."
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Cost</label>
              <input
                type="number"
                step="0.01"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
                placeholder="9.99"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">
                Billing Cycle
              </label>

              <Select.Root
                value={billingCycle}
                onValueChange={(value) =>
                  setBillingCycle(value as "monthly" | "yearly")
                }
              >
                {/* Closed field */}
                <Select.Trigger
                  style={{ cursor: "pointer" }}
                  className="
        w-full px-4 py-3
        rounded-xl border border-slate-700/50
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
                    style={{ cursor: "pointer" }}
                    side="bottom"
                    align="start"
                    position="popper"
                    sideOffset={6}
                    avoidCollisions={false}
                    className="
          z-50 rounded-xl border border-violet-500/50
          bg-slate-900/95 text-slate-100
          shadow-2xl shadow-black/40
          overflow-hidden
        "
                  >
                    <Select.Viewport className="p-1">
                      <Select.Item
                        value="monthly"
                        className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer
              outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                      >
                        <Select.ItemText>Monthly</Select.ItemText>
                      </Select.Item>

                      <Select.Item
                        value="yearly"
                        className="
              px-3 py-2 rounded-lg text-sm
              cursor-pointer
              outline-none
              data-highlighted:bg-violet-600/40
              data-highlighted:text-slate-50
            "
                      >
                        <Select.ItemText>Yearly</Select.ItemText>
                      </Select.Item>
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Next Billing Date
            </label>
            <input
              style={{ cursor: "pointer" }}
              type="date"
              value={nextBilling}
              onChange={(e) => setNextBilling(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              Category
            </label>

            <Select.Root
              value={category}
              onValueChange={(value) => setCategory(value)}
            >
              {/* Closed field */}
              <Select.Trigger
                style={{ cursor: "pointer" }}
                className="
        w-full px-4 py-3
        rounded-xl border border-slate-700/50
        bg-slate-800/80 text-slate-100
        flex items-center justify-between gap-2
        focus:outline-none
        transition-all
        data-[state=open]:border-violet-500
        data-[state=open]:ring-2
        data-[state=open]:ring-violet-500/30
      "
              >
                <Select.Value placeholder="Select category" />
                <Select.Icon>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </Select.Icon>
              </Select.Trigger>

              {/* Dropdown menu */}
              <Select.Portal>
                <Select.Content
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  position="popper"
                  className="
          z-50 rounded-xl border border-violet-500/50
          bg-slate-900/95 text-slate-100
          shadow-2xl shadow-black/40
          overflow-hidden
        "
                >
                  <Select.Viewport
                    className="p-1 max-h-60 overflow-y-auto"
                    style={{ cursor: "pointer" }}
                  >
                    {categories.map((cat) => (
                      <Select.Item
                        key={cat}
                        value={cat}
                        className="
                   px-3 py-2 rounded-lg text-sm
                   cursor-pointer
                   outline-none
                   data-highlighted:bg-violet-600/40
                   data-highlighted:text-slate-50
                           "
                      >
                        <Select.ItemText>{cat}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-3">Color</label>
            <div className="grid grid-cols-5 gap-3">
              {predefinedColors.map((color) => (
                <button
                  style={{ cursor: "pointer" }}
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`w-full aspect-square rounded-xl bg-linear-to-br ${color} transition-all ${
                    selectedColor === color
                      ? "ring-2 ring-violet-400 ring-offset-2 ring-offset-slate-900 scale-110"
                      : "hover:scale-105"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              style={{ cursor: "pointer" }}
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-full bg-slate-700/50 hover:bg-slate-600/50 transition-colors"
            >
              Cancel
            </button>
            <button
              style={{ cursor: "pointer" }}
              type="submit"
              className="flex-1 px-6 py-3 rounded-full bg-linear-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 transition-colors"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
