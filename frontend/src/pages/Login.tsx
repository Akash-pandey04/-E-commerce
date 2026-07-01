import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showRegisterBtn, setShowRegisterBtn] = useState(false);
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setShowRegisterBtn(false);

    if (!email) {
      setErrorMsg("Email is required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg("Invalid email format.");
      return;
    }
    if (!password) {
      setErrorMsg("Password is required.");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters.");
      return;
    }

    try {
      const res = await login(email, password);
      const data = res.data || res;
      if (data?.requiresVerification) {
        toast({
          title: "Verification Required",
          description: "Please verify your email address to log in.",
        });
        setLocation(`/register?email=${encodeURIComponent(email)}&verify=true`);
        return;
      }
      toast({
        title: "Login successful",
        description: "Welcome back!",
      });
      const params = new URLSearchParams(window.location.search);
      const redirectTo = params.get("redirect") || "/profile";
      setLocation(redirectTo);
    } catch (err: any) {
      const msg = err.message || "";
      if (msg.includes("No account found") || msg.includes("not found")) {
        setErrorMsg("No account found with this email. Please create a new account.");
        setShowRegisterBtn(true);
      } else if (msg.includes("Incorrect password")) {
        setErrorMsg("Incorrect password. Please try again.");
      } else {
        setErrorMsg(msg || "Login failed. Please try again.");
      }
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <Link href="/" className="font-serif text-3xl tracking-widest font-bold">MODERNO</Link>
            <h1 className="text-2xl font-serif mt-6 mb-2">Welcome Back</h1>
            <p className="text-muted-foreground text-sm">Sign in to access your account and saved items.</p>
          </div>

          {errorMsg && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-4 mb-6 rounded-none flex flex-col gap-3">
              <p className="font-medium">{errorMsg}</p>
              {showRegisterBtn && (
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full h-10 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-none text-xs tracking-wider uppercase font-semibold mt-1"
                  onClick={() => setLocation(`/register${window.location.search}`)}
                >
                  Create Account
                </Button>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-none bg-muted/50 border-border"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="/forgot-password" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 rounded-none bg-muted/50 border-border pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full h-12 rounded-none text-base tracking-wide uppercase mt-2">
              Sign In
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href={`/register${window.location.search}`} className="text-primary font-medium hover:underline">
              Create one
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
