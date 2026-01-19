import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CreditCard, Calendar, Zap, Crown, UserCheck } from "lucide-react";
import { useSubscription } from "@/context/SubscriptionContext"; // ✅ import context

export function SubscriptionSection() {
  // ✅ Get current plan from context
  const { currentPlan } = useSubscription();

  const getPlanIcon = (type: string) => {
    switch (type) {
      case 'single': return CreditCard;
      case 'basic': return Zap;
      case 'enterprise': return Crown;
      default: return UserCheck;
    }
  };

  const getUsageProgress = () => {
    if (currentPlan.type === 'enterprise' || !currentPlan.totalRuns) return 100;
    if (!currentPlan.runsLeft) return 0;
    return ((currentPlan.totalRuns - currentPlan.runsLeft) / currentPlan.totalRuns) * 100;
  };

  const CurrentPlanIcon = getPlanIcon(currentPlan.type);

  const getNextBillingDate = () => {
    const today = new Date();
    const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    const lastDayNextMonth = new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0);
    return lastDayNextMonth.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6 animate-fade-in p-4 md:p-0">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Subscription</h2>
        <p className="text-muted-foreground">Manage your ShredSafe subscription and usage</p>
      </div>

      {/* Current Plan Status */}
      <Card className="shadow-lg border-accent/20 rounded-xl">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md">
                <CurrentPlanIcon className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="flex items-center gap-2">
                  {currentPlan.name} Plan
                  <Badge className="bg-green-100 text-green-800 border-green-300">Active</Badge>
                </CardTitle>
                <CardDescription>
                  Renews on {new Date(currentPlan.expiryDate).toLocaleDateString()}
                </CardDescription>
              </div>
            </div>
            <div className="text-left sm:text-right w-full sm:w-auto">
              <p className="text-2xl font-bold text-primary">{currentPlan.price}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Usage this month</span>
              <span className="font-medium text-foreground">
                {currentPlan.type === 'enterprise' ? 'Unlimited' : `${currentPlan.runsLeft} of ${currentPlan.totalRuns} erasures remaining`}
              </span>
            </div>
            <Progress
              value={getUsageProgress()}
              className="h-2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Next billing: {getNextBillingDate()}</span>
            </div>
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{currentPlan.type === 'enterprise' ? 'Dedicated support' : 'Priority support'}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Plan Features */}
      <Card className="shadow-card rounded-xl">
        <CardHeader>
          <CardTitle>Current Plan Features</CardTitle>
          <CardDescription>What's included in your {currentPlan.name} subscription</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {currentPlan.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
