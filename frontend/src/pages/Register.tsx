import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Register() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { register, verifyOTP } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const verifyParam = params.get("verify");
    const emailParam = params.get("email");
    if (verifyParam === "true" && emailParam) {
      setEmail(emailParam);
      setShowOtpScreen(true);
    }
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (!val.startsWith("+91 ")) {
      val = "+91 " + val.replace(/^\+?9?1?\s?/, "");
    }
    const digits = val.slice(4).replace(/\D/g, "");
    if (digits.length <= 10) {
      setPhone("+91 " + digits);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (otpCode.length !== 6) {
      setErrorMsg("OTP must be 6 digits.");
      return;
    }

    setIsVerifying(true);
    try {
      await verifyOTP(email, otpCode);
      toast({
        title: "Email verified successfully",
        description: "Welcome to MODERNO!",
      });
      const params = new URLSearchParams(window.location.search);
      const redirectTo = params.get("redirect") || "/profile";
      setLocation(redirectTo);
    } catch (err: any) {
      setErrorMsg(err.message || "Invalid or expired OTP. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");

    if (!name || name.trim() === "") {
      setErrorMsg("First name is required.");
      return;
    }
    if (!lastName || lastName.trim() === "") {
      setErrorMsg("Last name is required.");
      return;
    }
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
    if (!phone) {
      setErrorMsg("Phone number is required.");
      return;
    }
    const phoneRegex = /^\+91\s?\d{10}$/;
    if (!phoneRegex.test(phone)) {
      setErrorMsg("Phone number must start with +91 followed by 10 digits.");
      return;
    }

    try {
      const res = await register(name, lastName, email, password, phone);
      const data = res.data || res;
      if (data?.requiresVerification) {
        toast({
          title: "Verification Code Sent",
          description: "An OTP has been generated and sent to your email address.",
        });
        setShowOtpScreen(true);
      } else {
        toast({
          title: "Account created successfully",
          description: "Please sign in to proceed.",
        });
        const params = new URLSearchParams(window.location.search);
        const redirectTo = params.get("redirect");
        if (redirectTo) {
          setLocation(`/login?redirect=${redirectTo}`);
        } else {
          setLocation("/login");
        }
      }
    } catch (err: any) {
      const msg = err.message || "";
      if (msg.includes("already exists")) {
        setErrorMsg("An account with this email already exists. Please sign in instead.");
      } else {
        setErrorMsg(msg || "Registration failed. Please try again.");
      }
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <Link href="/" className="font-serif text-3xl tracking-widest font-bold">MODERNO</Link>
            <h1 className="text-2xl font-serif mt-6 mb-2">
              {showOtpScreen ? "Verify Your Email" : "Create Account"}
            </h1>
            <p className="text-muted-foreground text-sm">
              {showOtpScreen 
                ? `We have sent a 6-digit verification code to ${email}`
                : "Sign up for exclusive access and faster checkout."}
            </p>
          </div>
          
          {errorMsg && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-4 mb-6 rounded-none font-medium">
              {errorMsg}
            </div>
          )}
          
          {showOtpScreen ? (
            <form onSubmit={handleOtpSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="otp">6-Digit Verification Code</Label>
                <Input 
                  id="otp" 
                  type="text" 
                  maxLength={6}
                  placeholder="000000" 
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                  required
                  className="h-12 rounded-none bg-muted/50 border-border text-center text-xl font-mono tracking-[0.5em] focus:bg-background pr-0 pl-4"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isVerifying} 
                className="w-full h-12 rounded-none text-base tracking-wide uppercase mt-4"
              >
                {isVerifying ? "Verifying..." : "Verify & Complete Registration"}
              </Button>
              
              <div className="text-center text-xs text-muted-foreground mt-4">
                Didn't receive the code?{" "}
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="text-primary hover:underline font-semibold"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">First Name</Label>
                  <Input 
                    id="name" 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-12 rounded-none bg-muted/50 border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName" 
                    type="text" 
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="h-12 rounded-none bg-muted/50 border-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  value={phone}
                  onChange={handlePhoneChange}
                  required
                  className="h-12 rounded-none bg-muted/50 border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 rounded-none bg-muted/50 border-border"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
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
              
              <Button type="submit" className="w-full h-12 rounded-none text-base tracking-wide uppercase mt-4">
                Create Account
              </Button>
            </form>
          )}
          
          <div className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href={`/login${window.location.search}`} className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
