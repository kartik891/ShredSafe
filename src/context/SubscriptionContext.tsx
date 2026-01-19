import { createContext, useContext, useState, ReactNode } from "react";

interface Plan {
  name: string;
  type: string;
  runsLeft: number;
  totalRuns: number;
  expiryDate: string;
  price: string;
  features: string[];
}

interface SubscriptionContextType {
  currentPlan: Plan;
  decrementErasures: () => void;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const SubscriptionProvider = ({ children }: { children: ReactNode }) => {
  const [currentPlan, setCurrentPlan] = useState<Plan>({
    name: "Basic",
    type: "basic",
    runsLeft: 10, // initial erasures
    totalRuns: 10,
    expiryDate: "2024-12-31",
    price: "$99/month",
    features: ["10 erasures per month", "Signed certificates", "Military-grade security", "Priority support"]
  });

  const decrementErasures = () => {
    if (currentPlan.runsLeft > 0) {
      setCurrentPlan(prev => ({
        ...prev,
        runsLeft: prev.runsLeft - 1
      }));
    }
  };

  return (
    <SubscriptionContext.Provider value={{ currentPlan, decrementErasures }}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) throw new Error("useSubscription must be used within a SubscriptionProvider");
  return context;
};
