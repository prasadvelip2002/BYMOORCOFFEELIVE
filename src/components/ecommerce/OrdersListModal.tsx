import React, { useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import {
  X,
  Package,
  Calendar,
  Truck,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

export function OrdersListModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { orders, isOrdersLoading, refreshUserOrders, setActiveOrder, user } = useShop();

  useEffect(() => {
    if (isOpen && user?.email) {
      void refreshUserOrders();
    }
  }, [isOpen, user?.email]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
        <div className="relative w-full max-w-2xl transform overflow-hidden rounded-3xl bg-card text-left shadow-2xl transition-all border border-border">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Package className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">My Coffee Orders</h3>
                <p className="text-xs text-muted-foreground">
                  Track and review all your estate coffee shipments
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {user?.email && (
                <button
                  type="button"
                  onClick={() => void refreshUserOrders()}
                  disabled={isOrdersLoading}
                  title="Refresh orders from server"
                  aria-label="Refresh orders"
                  className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`size-4 ${isOrdersLoading ? "animate-spin text-accent" : ""}`} />
                </button>
              )}
              <button
                onClick={onClose}
                className="rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            {isOrdersLoading && orders.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <RefreshCw className="size-8 mx-auto animate-spin text-accent" />
                <p className="text-xs text-muted-foreground">Fetching your orders from Bymoor...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <Package className="size-8 stroke-1" />
                </div>
                <h4 className="font-display text-lg">No orders yet</h4>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                  When you place an order with Bymoor Coffee, your receipt and real-time tracking will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-2xl border border-border bg-background space-y-3 transition-shadow hover:shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                      <div>
                        <span className="text-xs text-muted-foreground">Order ID</span>
                        <p className="font-mono font-bold text-sm text-foreground">
                          {order.orderNumber}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-muted-foreground">Order Date</span>
                        <p className="text-xs font-semibold text-foreground">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Status & Delivery */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-600 dark:text-emerald-400 font-bold">
                        <Truck className="size-3.5" /> {order.status}
                      </span>
                      <span className="text-muted-foreground">
                        Est. Delivery: <strong>{order.estimatedDeliveryDate}</strong>
                      </span>
                    </div>

                    {/* Items */}
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-xs">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="size-10 rounded-lg object-cover border border-border shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-foreground truncate">
                              {item.name}
                            </p>
                            <p className="text-[0.7rem] text-muted-foreground">
                              {item.weight} • {item.grind} • Qty: {item.quantity}
                            </p>
                          </div>
                          <span className="font-bold text-foreground">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-border text-xs">
                      <span className="font-bold text-foreground">
                        Total: ₹{order.total} ({order.paymentMethod.toUpperCase()})
                      </span>
                      <button
                        onClick={() => {
                          setActiveOrder(order);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-secondary dark:text-gold hover:underline"
                      >
                        <span>View Details & Track</span>
                        <ChevronRight className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
