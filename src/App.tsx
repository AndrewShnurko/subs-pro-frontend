import { useState } from "react";
import { useEffect } from "react";
import { SettingsOverlay } from "./components/SettingsOverlay";
import { AddSubscriptionModal } from "./components/AddSubscriptionModal";
import { SubscriptionCard } from "./components/SubscriptionCard";
import { Settings, Plus, TrendingUp, DollarSign, Calendar } from "lucide-react";
import image from "./assets/image.png";
export interface Subscription {
  id: string;
  name: string;
  cost: number;
  billingCycle: "monthly" | "yearly";
  nextBilling: string;
  category: string;
  color: string;
}

type Currency = "USD" | "EUR" | "GBP" | "JPY" | "UAH";
const getCurrencySymbol = (currency: Currency) => {
  switch (currency) {
    case "EUR":
      return "€";
    case "GBP":
      return "£";
    case "JPY":
      return "¥";
    case "UAH":
      return "₴";
    case "USD":
    default:
      return "$";
  }
};
type DateFormat = "MM/DD/YYYY" | "DD/MM/YYYY" | "YYYY-MM-DD";

export interface Settings {
  currency: Currency;
  dateFormat: DateFormat;
  emailReminders: boolean;
  billingAlerts: boolean;
  reminderDays: number;
}
const defaultSettings: Settings = {
  currency: "USD",
  dateFormat: "MM/DD/YYYY",
  emailReminders: false,
  billingAlerts: false,
  reminderDays: 3,
};
//const allowedCurrencies: Currency[] = ["USD", "EUR", "GBP", "JPY", "UAH"];
//const allowedDateFormats: DateFormat[] = [
//  "MM/DD/YYYY",
//  "DD/MM/YYYY",
//  "YYYY-MM-DD",
//];

const currencyRates: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 150.25,
  UAH: 42.2,
};

export default function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const defaultSubscriptions: Subscription[] = [
    {
      id: "1",
      name: "Netflix",
      cost: 15.99,
      billingCycle: "monthly",
      nextBilling: "2025-12-15",
      category: "Entertainment",
      color: "from-red-500 to-red-600",
    },
    {
      id: "2",
      name: "Spotify",
      cost: 10.99,
      billingCycle: "monthly",
      nextBilling: "2025-12-14",
      category: "Music",
      color: "from-green-500 to-green-600",
    },
    {
      id: "3",
      name: "Adobe Creative Cloud",
      cost: 54.99,
      billingCycle: "monthly",
      nextBilling: "2025-12-20",
      category: "Productivity",
      color: "from-red-600 to-pink-600",
    },
    {
      id: "4",
      name: "GitHub Pro",
      cost: 48.0,
      billingCycle: "yearly",
      nextBilling: "2026-03-15",
      category: "Development",
      color: "from-gray-700 to-gray-800",
    },
    {
      id: "5",
      name: "Disney+",
      cost: 13.99,
      billingCycle: "monthly",
      nextBilling: "2025-12-10",
      category: "Entertainment",
      color: "from-blue-600 to-blue-700",
    },
    {
      id: "6",
      name: "Hbo Max",
      cost: 10.99,
      billingCycle: "monthly",
      nextBilling: "2025-12-17",
      category: "Entertainment",
      color: "from-black-600 to-black-700",
    },
  ];
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
    const saved = localStorage.getItem("subspro_subscriptions");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultSubscriptions;
      }
    }
    return defaultSubscriptions;
  });

  useEffect(() => {
    localStorage.setItem(
      "subspro_subscriptions",
      JSON.stringify(subscriptions)
    );
  }, [subscriptions]);

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem("subspro_settings");
    if (!saved) return defaultSettings;

    try {
      const parsed = JSON.parse(saved) as Partial<Settings>;

      const safe: Settings = {
        currency: parsed.currency ?? defaultSettings.currency,
        dateFormat: parsed.dateFormat ?? defaultSettings.dateFormat,
        emailReminders:
          typeof parsed.emailReminders === "boolean"
            ? parsed.emailReminders
            : defaultSettings.emailReminders,
        billingAlerts:
          typeof parsed.billingAlerts === "boolean"
            ? parsed.billingAlerts
            : defaultSettings.billingAlerts,
        reminderDays:
          typeof parsed.reminderDays === "number" &&
          parsed.reminderDays >= 1 &&
          parsed.reminderDays <= 30
            ? parsed.reminderDays
            : defaultSettings.reminderDays,
      };

      return safe;
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem("subspro_settings", JSON.stringify(settings));
  }, [settings]);

  const formatCurrency = (value: number) => {
    const rate = currencyRates[settings.currency];
    const converted = value * rate;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: settings.currency,
    }).format(converted);
  };

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");

    switch (settings.dateFormat) {
      case "DD/MM/YYYY":
        return `${dd}/${mm}/${yyyy}`;
      case "YYYY-MM-DD":
        return `${yyyy}-${mm}-${dd}`;
      case "MM/DD/YYYY":
      default:
        return `${mm}/${dd}/${yyyy}`;
    }
  };

  const addSubscription = (subscription: Omit<Subscription, "id">) => {
    const newSubscription = {
      ...subscription,
      id: Date.now().toString(),
    };
    setSubscriptions([...subscriptions, newSubscription]);
  };

  const deleteSubscription = (id: string) => {
    setSubscriptions(subscriptions.filter((sub) => sub.id !== id));
  };

  const calculateMonthlyTotal = () => {
    return subscriptions.reduce((total, sub) => {
      if (sub.billingCycle === "monthly") {
        return total + sub.cost;
      } else {
        return total + sub.cost / 12;
      }
    }, 0);
  };

  const calculateYearlyTotal = () => {
    return subscriptions.reduce((total, sub) => {
      if (sub.billingCycle === "monthly") {
        return total + sub.cost * 12;
      } else {
        return total + sub.cost;
      }
    }, 0);
  };

  const getUpcomingBilling = () => {
    const sorted = [...subscriptions].sort(
      (a, b) =>
        new Date(a.nextBilling).getTime() - new Date(b.nextBilling).getTime()
    );
    return sorted[0];
  };

  const upcomingBilling = getUpcomingBilling();
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-700/50 backdrop-blur-sm bg-slate-900/50 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={image} alt="Logo" className="w-10 h-10 object-contain" />
            <h1 className="text-xl">SubsPro</h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Reset Button */}
            <button
              style={{ cursor: "pointer" }}
              onClick={() => {
                localStorage.removeItem("subspro_subscriptions");
                setSubscriptions(defaultSubscriptions);
              }}
              className="text-sm px-3 py-1.5 rounded-full 
               bg-slate-800/50 hover:bg-slate-700/50 
               transition-colors text-slate-300"
            >
              Reset
            </button>

            {/* Settings Button */}
            <button
              style={{ cursor: "pointer" }}
              onClick={() => setIsSettingsOpen(true)}
              className="p-2.5 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div
            className=" rounded-2xl border border-slate-700/50 p-6
      bg-slate-800/40 hover:bg-slate-800/60
      transform-gpu hover:-translate-y-1 hover:scale-[1.02]
      transition-transform"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-violet-500/10 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-violet-400" />
              </div>
              <span className="text-slate-400">Monthly Cost</span>
            </div>
            <div className="text-3xl">
              {formatCurrency(calculateMonthlyTotal())}
            </div>
          </div>

          <div
            className=" rounded-2xl border border-slate-700/50 p-6
      bg-slate-800/40 hover:bg-slate-800/60
      transform-gpu hover:-translate-y-1 hover:scale-[1.02]
      transition-transform "
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-slate-400">Yearly Cost</span>
            </div>
            <div className="text-3xl">
              {formatCurrency(calculateYearlyTotal())}
            </div>
          </div>

          <div
            className="rounded-2xl bg-slate-800/40 border border-slate-700/50 p-6 hover:bg-slate-800/60
      transform-gpu hover:-translate-y-1 hover:scale-[1.02]
      transition-transform "
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-slate-400">Active Subscriptions</span>
            </div>
            <div className="text-3xl">{subscriptions.length}</div>
          </div>
        </div>

        {/* Upcoming Billing Alert */}
        {upcomingBilling && (
          <div className="rounded-2xl bg-linear-to-r from-violet-900/40 to-purple-900/40 border border-violet-500/50 p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 mb-1">Next billing</p>
                <p className="text-xl">
                  {upcomingBilling.name} -{" "}
                  {formatCurrency(upcomingBilling.cost)} on{" "}
                  {formatDate(upcomingBilling.nextBilling)}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-violet-400" />
            </div>
          </div>
        )}

        {/* Header with Add Button */}
        <div className="flex items-center justify-between mb-6 tracking-tight">
          <h2 className="text-2xl bg-linear-to-b from-white to-slate-300 bg-clip-text ">
            Your Subscriptions
          </h2>
          <button
            style={{ cursor: "pointer" }}
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5
             rounded-full bg-linear-to-r from-violet-500 to-purple-500
             hover:from-violet-600 hover:to-purple-600 
             transition-all shadow-lg shadow-violet-500/25
            transform-gpu hover:-translate-y-1 hover:scale-[1.02]"
          >
            <Plus className="w-5 h-5" />
            Add Subscription
          </button>
        </div>

        {/* Subscriptions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map((subscription) => (
            
            <SubscriptionCard
              key={subscription.id}
              subscription={subscription}
              onDelete={deleteSubscription}
              formatCurrency={formatCurrency}
              formatDate={formatDate}
              reminderDays={settings.reminderDays}
              currencySymbol={getCurrencySymbol(settings.currency)}
            />
          ))}
        </div>

        {subscriptions.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-slate-800/40 flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-slate-400 mb-4">No subscriptions yet</p>
            <button
              style={{ cursor: "pointer" }}
              onClick={() => setIsAddModalOpen(true)}
              className="px-6 py-2.5 rounded-full bg-linear-to-r from-violet-500 to-purple-500
               hover:from-violet-600 hover:to-purple-600 transition-all"
            >
              Add Your First Subscription
            </button>
          </div>
        )}
      </div>

      {/* Modals */}
      <SettingsOverlay
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onChangeSettings={setSettings}
      />

      <AddSubscriptionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addSubscription}
      />
    </div>
  );
}
