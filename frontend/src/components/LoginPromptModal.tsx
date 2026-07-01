import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Tag, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

export function LoginPromptModal() {
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated) return;

    const alreadyShown = sessionStorage.getItem("moderno_login_prompt_shown");
    if (alreadyShown) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem("moderno_login_prompt_shown", "true");
    }, 20000);

    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  const handleClose = () => setIsOpen(false);

  if (isAuthenticated) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-md bg-background rounded-2xl shadow-2xl border border-border pointer-events-auto overflow-hidden"
              data-testid="modal-login-prompt"
            >
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                data-testid="btn-close-login-prompt"
                aria-label="Close"
              >
                <X size={16} className="text-muted-foreground" />
              </button>

              {/* Top accent bar */}
              <div className="h-1 w-full bg-primary" />

              <div className="px-8 py-8">
                {/* Header */}
                <div className="mb-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <Sparkles size={22} className="text-primary" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold mb-1">Don't miss out!</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Sign in to unlock exclusive member perks, track orders, and save your wishlist.
                  </p>
                </div>

                {/* Perks list */}
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <Tag size={14} className="text-foreground" />
                    </div>
                    <span>Early access to sales &amp; new drops</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <Truck size={14} className="text-foreground" />
                    </div>
                    <span>Free shipping on your first order</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <Sparkles size={14} className="text-foreground" />
                    </div>
                    <span>Personalised style recommendations</span>
                  </li>
                </ul>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Button
                    asChild
                    className="w-full h-12 rounded-none tracking-widest uppercase text-sm font-semibold"
                    onClick={handleClose}
                    data-testid="btn-login-from-prompt"
                  >
                    <Link href="/login">Sign In</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full h-12 rounded-none tracking-widest uppercase text-sm"
                    onClick={handleClose}
                    data-testid="btn-register-from-prompt"
                  >
                    <Link href="/register">Create Account</Link>
                  </Button>
                </div>

                {/* Dismiss */}
                <button
                  onClick={handleClose}
                  className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors mt-4"
                  data-testid="btn-dismiss-login-prompt"
                >
                  Continue browsing without signing in
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
