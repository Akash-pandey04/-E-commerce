import { useState } from "react";
import { Link, useLocation } from "wouter";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { api } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleRequestOtp = async (e: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);
    try {
      await api.forgotPassword(email);
      toast({
        title: "Reset Code Sent",
        description: "A 6-digit password reset OTP has been sent to your email.",
      });
      setStep(2);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to send reset code. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (otp.length !== 6) {
      setErrorMsg("OTP must be 6 digits.");
      return;
    }

    if (newPassword.length < 8) {
      setErrorMsg("Password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      await api.resetPassword(email, otp, newPassword);
      toast({
        title: "Password Reset Successful",
        description: "Your password has been updated.",
      });
      setStep(3);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to reset password. Please verify the OTP.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
        <div className="w-full max-w-md bg-background p-8 md:p-10 border shadow-sm">
          {step !== 3 && (
            <Link href="/login" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
              <ArrowLeft size={16} className="mr-2" />
              Back to login
            </Link>
          )}
          
          {errorMsg && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-4 mb-6 rounded-none font-medium">
              {errorMsg}
            </div>
          )}

          {step === 1 && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-serif mb-2">Reset Password</h1>
                <p className="text-muted-foreground text-sm">
                  Enter your email address and we'll send you an OTP to reset your password.
                </p>
              </div>
              
              <form onSubmit={handleRequestOtp} className="space-y-6">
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
                
                <Button type="submit" disabled={isSubmitting} className="w-full h-12 rounded-none text-base tracking-wide uppercase">
                  {isSubmitting ? "Sending..." : "Send Reset Code"}
                </Button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-serif mb-2">Enter OTP & Password</h1>
                <p className="text-muted-foreground text-sm">
                  Enter the 6-digit OTP code sent to <span className="font-semibold text-foreground">{email}</span> and choose a new password.
                </p>
              </div>
              
              <form onSubmit={handleResetPassword} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="otp">6-Digit Verification Code</Label>
                  <Input 
                    id="otp" 
                    type="text" 
                    maxLength={6}
                    placeholder="000000" 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    required
                    className="h-12 rounded-none bg-muted/50 border-border text-center text-xl font-mono tracking-[0.5em] focus:bg-background pr-0 pl-4"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <div className="relative">
                    <Input 
                      id="newPassword" 
                      type={showPassword ? "text" : "password"} 
                      placeholder="At least 8 characters"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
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

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input 
                    id="confirmPassword" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="h-12 rounded-none bg-muted/50 border-border"
                  />
                </div>
                
                <Button type="submit" disabled={isSubmitting} className="w-full h-12 rounded-none text-base tracking-wide uppercase mt-4">
                  {isSubmitting ? "Resetting..." : "Reset Password"}
                </Button>

                <div className="text-center text-xs text-muted-foreground mt-4">
                  Didn't receive the code?{" "}
                  <button
                    type="button"
                    onClick={handleRequestOtp}
                    className="text-primary hover:underline font-semibold"
                  >
                    Resend OTP
                  </button>
                </div>
              </form>
            </>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-2xl font-serif mb-4">Password Reset Successful</h2>
              <p className="text-muted-foreground text-sm mb-8 text-center leading-relaxed">
                Your password has been successfully updated. You can now return to login and sign in with your new password.
              </p>
              <Button asChild className="w-full h-12 rounded-none uppercase tracking-wider font-semibold text-sm">
                <Link href="/login">Return to Login</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
