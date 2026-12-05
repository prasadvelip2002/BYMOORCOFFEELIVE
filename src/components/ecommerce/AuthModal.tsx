import React, { useState } from "react";
import { useShop } from "@/context/ShopContext";
import { triggerGoogleSignIn } from "@/lib/googleAuth";
import {
  X,
  User,
  Mail,
  Lock,
  Phone,
  CheckCircle,
  Package,
  MapPin,
  LogOut,
  Sparkles,
  ArrowRight,
  Coffee,
} from "lucide-react";
import { toast } from "sonner";

export function AuthModal() {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    user,
    login,
    logout,
    orders,
    savedAddress,
    setActiveOrder,
  } = useShop();

  const [tab, setTab] = useState<"signin" | "register">("signin");
  const [email, setEmail] = useState("prasadvelip2002@gmail.com");
  const [name, setName] = useState("Prasad Velip");
  const [phone, setPhone] = useState("9108553083");
  const [password, setPassword] = useState("");

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter a valid email address");
      return;
    }
    login(email, name, phone);
  };

  const handleGoogleSignIn = () => {
    void triggerGoogleSignIn(
      (gUser) => {
        login(gUser.email, gUser.name);
      },
      () => {
        // Fallback when VITE_GOOGLE_CLIENT_ID is not yet configured in .env
        login(
          email || "prasadvelip2002@gmail.com",
          name || "Prasad Velip",
          phone
        );
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsAuthModalOpen(false)}
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
        <div className="relative w-full max-w-md transform overflow-hidden rounded-3xl bg-card text-left shadow-2xl transition-all border border-border">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background px-6 py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Coffee className="size-4" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-foreground">
                  {user ? "My Coffee Account" : "Welcome to Bymoor Coffee"}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Chikmagalur Single Origin Estate Club
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* User Profile View if Logged In */}
          {user ? (
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-espresso/5 border border-border">
                <div className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground font-display text-xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-sm text-foreground truncate">{user.name}</h4>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  {user.phone && (
                    <p className="text-xs text-muted-foreground mt-0.5">+91 {user.phone}</p>
                  )}
                </div>
              </div>

              {/* Account Quick Stats */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-2xl border border-border bg-background">
                  <Package className="size-4 text-accent mx-auto mb-1" />
                  <span className="font-display text-lg font-bold text-foreground block">
                    {orders.length}
                  </span>
                  <span className="text-[0.68rem] text-muted-foreground uppercase font-semibold">
                    Orders Placed
                  </span>
                </div>
                <div className="p-3 rounded-2xl border border-border bg-background">
                  <Sparkles className="size-4 text-secondary mx-auto mb-1" />
                  <span className="font-display text-lg font-bold text-secondary block">
                    Estate VIP
                  </span>
                  <span className="text-[0.68rem] text-muted-foreground uppercase font-semibold">
                    Member Status
                  </span>
                </div>
              </div>

              {/* Saved Address Preview */}
              {savedAddress && (
                <div className="p-3.5 rounded-2xl border border-border bg-background text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-foreground">
                    <MapPin className="size-3.5 text-accent" />
                    <span>Saved Delivery Address</span>
                  </div>
                  <p className="text-muted-foreground">
                    {savedAddress.flatHouse}, {savedAddress.streetArea}, {savedAddress.city},{" "}
                    {savedAddress.state} - {savedAddress.pincode}
                  </p>
                </div>
              )}

              {/* Recent Orders List */}
              {orders.length > 0 && (
                <div className="space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Recent Orders
                  </h5>
                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1 text-xs">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        onClick={() => {
                          setActiveOrder(ord);
                          setIsAuthModalOpen(false);
                        }}
                        className="p-2.5 rounded-xl border border-border bg-background hover:border-accent/40 cursor-pointer flex items-center justify-between"
                      >
                        <div>
                          <p className="font-mono font-bold text-[0.75rem]">{ord.orderNumber}</p>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-[0.68rem]">
                            {ord.status}
                          </span>
                        </div>
                        <span className="font-bold text-secondary">₹{ord.total}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sign Out Button */}
              <div className="pt-2 border-t border-border flex justify-between items-center">
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-2 text-xs font-semibold text-destructive hover:underline"
                >
                  <LogOut className="size-4" /> Sign Out
                </button>
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(false)}
                  className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:bg-secondary transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Sign In / Register Form */
            <div className="p-6 space-y-4">
              {/* Continue with Google Button */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="w-full flex items-center justify-center gap-3 rounded-xl border border-border bg-background py-3 px-4 text-sm font-semibold text-foreground hover:bg-muted transition-colors shadow-sm"
              >
                <svg className="size-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative flex items-center py-1">
                <div className="grow border-t border-border" />
                <span className="mx-3 shrink text-[0.68rem] uppercase tracking-wider text-muted-foreground font-semibold">
                  or with email
                </span>
                <div className="grow border-t border-border" />
              </div>

              {/* Tab Selector */}
              <div className="grid grid-cols-2 rounded-2xl bg-espresso/5 p-1 border border-border text-xs font-semibold">
                <button
                  onClick={() => setTab("signin")}
                  className={`py-2 rounded-xl transition-all ${
                    tab === "signin"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setTab("register")}
                  className={`py-2 rounded-xl transition-all ${
                    tab === "register"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {tab === "register" && (
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="size-4 absolute left-3 top-3 text-muted-foreground" />
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-xs focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="size-4 absolute left-3 top-3 text-muted-foreground" />
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-xs focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                {tab === "register" && (
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="size-4 absolute left-3 top-3 text-muted-foreground" />
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-xs focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Password (Optional for Demo)
                  </label>
                  <div className="relative">
                    <Lock className="size-4 absolute left-3 top-3 text-muted-foreground" />
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-xs focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-xs font-bold text-primary-foreground hover:bg-secondary transition-all shadow-md"
                >
                  <span>{tab === "signin" ? "Sign In" : "Create Account"}</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </form>

              {/* 1-Click Fast Login Helper */}
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => login("prasadvelip2002@gmail.com", "Prasad Velip", "9108553083")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-accent/60 bg-accent/10 px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent/20 transition-colors"
                >
                  <Sparkles className="size-3 text-accent" />
                  <span>One-Click Sign In as Prasad Velip</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
