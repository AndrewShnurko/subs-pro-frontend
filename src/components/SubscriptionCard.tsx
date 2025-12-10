import { Trash2, Calendar, } from "lucide-react";
import type { Subscription } from "../App";

interface SubscriptionCardProps {
  subscription: Subscription;
  onDelete: (id: string) => void;
  formatCurrency: (value: number) => string;
  formatDate: (isoDate: string) => string;
  reminderDays: number;
  currencySymbol: string;
}

export function SubscriptionCard({
  subscription,
  onDelete,
  formatCurrency,
  formatDate,
  currencySymbol,
}: SubscriptionCardProps) {
  const getDaysUntilBilling = () => {
    const today = new Date();
    const billingDate = new Date(subscription.nextBilling);
    const diffTime = billingDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntil = getDaysUntilBilling();
  //const isSoon = daysUntil >= 0 && daysUntil <= reminderDays;

  return (
    <div
      style={{ cursor: "pointer" }}
      className="group
  rounded-2xl border border-slate-700/50 p-6
  bg-slate-800/40 hover:bg-linear-to-br hover:from-violet-800/40 hover:to-purple-800/40
  transform-gpu hover:-translate-y-1 hover:scale-[1.02]
  transition-transform"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-full bg-linear-to-br ${subscription.color} flex items-center justify-center shrink-0`}
        >
          <span className="text-lg">{subscription.name[0]}</span>
        </div>
        <button
          style={{ cursor: "pointer" }}
          onClick={() => onDelete(subscription.id)}
          className="p-2 rounded-full
    text-slate-500 hover:text-red-400
    hover:bg-red-500/10
    opacity-0 group-hover:opacity-100
    transition-colors"
        >
          <Trash2 className="w-4 h-4"/>
        </button>
      </div>

      <h3 className="text-xl mb-1">{subscription.name}</h3>
      <p className="text-slate-400 text-sm mb-4">{subscription.category}</p>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <span className=" text-slate-400 text-lg font-medium">{currencySymbol} </span>
            <span className="text-sm">Cost</span>
          </div>
          <span className="text-lg">
            {formatCurrency(subscription.cost)}
            <span className="text-sm text-slate-400">
              /{subscription.billingCycle === "monthly" ? "mo" : "yr"}
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">Next billing</span>
          </div>
          <span className="text-sm text-slate-300">
            {daysUntil === 0
              ? "Today"
              : daysUntil === 1
              ? "Tomorrow"
              : `${daysUntil} days`}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-4 relative">
        <div className="text-xs text-slate-500">
          <div
            className="absolute left-0 top-0 h-0.5 w-full
          bg-slate-700/50"
          />
          <div
            className="absolute left-0 top-0 h-0.5 w-full
           bg-slate-700/50 group-hover:bg-linear-to-r group-hover:from-yellow-400 group-hover:to-yellow-600
            origin-left scale-x-0 group-hover:scale-x-100
            transition-transform duration-300"
          />
          {formatDate(subscription.nextBilling)}
        </div>
      </div>
    </div>
  );
}
