import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";

const zipCodeMap: Record<string, { city: string; state: string }> = {
  "440008": { city: "Nagpur", state: "Maharashtra" },
  "440010": { city: "Nagpur", state: "Maharashtra" },
  "440012": { city: "Nagpur", state: "Maharashtra" },
  "110001": { city: "New Delhi", state: "Delhi" },
  "110002": { city: "New Delhi", state: "Delhi" },
  "110011": { city: "New Delhi", state: "Delhi" },
  "400001": { city: "Mumbai", state: "Maharashtra" },
  "400002": { city: "Mumbai", state: "Maharashtra" },
  "400011": { city: "Mumbai", state: "Maharashtra" },
  "560001": { city: "Bengaluru", state: "Karnataka" },
  "560002": { city: "Bengaluru", state: "Karnataka" },
  "560038": { city: "Bengaluru", state: "Karnataka" },
  "600001": { city: "Chennai", state: "Tamil Nadu" },
  "600002": { city: "Chennai", state: "Tamil Nadu" },
  "700001": { city: "Kolkata", state: "West Bengal" },
  "700002": { city: "Kolkata", state: "West Bengal" },
  "500001": { city: "Hyderabad", state: "Telangana" },
  "500002": { city: "Hyderabad", state: "Telangana" },
  "411001": { city: "Pune", state: "Maharashtra" },
  "411002": { city: "Pune", state: "Maharashtra" },
  "380001": { city: "Ahmedabad", state: "Gujarat" },
  "302001": { city: "Jaipur", state: "Rajasthan" },
  "682001": { city: "Kochi", state: "Kerala" },
};

export function AddressPromptModal() {
  const { user, isAuthenticated, updateProfile } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [address, setAddress] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipError, setZipError] = useState("");

  // Populate names when user loads
  useEffect(() => {
    if (user) {
      const cleanName = user.name ? user.name.replace(/[._]/g, " ") : "";
      const parts = cleanName.split(" ");
      setFirstName(parts[0] || "");
      setLastName(parts.slice(1).join(" ") || user.lastName || "");
      setPhone(user.phone || "+91 ");
    }
  }, [user]);

  // Open modal if user is authenticated but has no address
  useEffect(() => {
    if (isAuthenticated && user && (!user.address || !user.address.address)) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, [isAuthenticated, user]);

  // Auto-fill city/state based on ZIP code
  useEffect(() => {
    const cleanZip = zipCode.trim().replace(/\s/g, "");
    if (cleanZip.length === 6) {
      const match = zipCodeMap[cleanZip];
      if (match) {
        setCity(match.city);
        setState(match.state);
        setZipError("");
      } else {
        setCity("");
        setState("");
        setZipError("We are unable to deliver to this location (unserviceable PIN).");
      }
    } else {
      setZipError("");
    }
  }, [zipCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName || !lastName || !address || !city || !state || !zipCode) {
      toast({
        title: "Validation Error",
        description: "Please fill all shipping address fields.",
        variant: "destructive",
      });
      return;
    }

    if (zipError) {
      toast({
        title: "PIN Code Error",
        description: "Please enter a serviceable 6-digit PIN code.",
        variant: "destructive",
      });
      return;
    }

    const phoneRegex = /^\+91\s?\d{10}$/;
    if (!phoneRegex.test(phone.trim())) {
      toast({
        title: "Phone Validation Error",
        description: "Phone number must start with +91 followed by 10 digits.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await updateProfile({
        address: {
          firstName,
          lastName,
          phone,
          address,
          city,
          state,
          zipCode,
        },
      });

      toast({
        title: "Address Saved",
        description: "Your shipping address has been successfully saved to your profile.",
      });
      setIsOpen(false);
    } catch (err: any) {
      toast({
        title: "Save Failed",
        description: err.message || "Failed to save address details.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop - Non-clickable to force entry */}
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        />

        {/* Modal content */}
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg bg-background border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
        >
          {/* Accent Line */}
          <div className="h-1.5 w-full bg-primary" />

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                <MapPin size={22} className="text-primary" />
              </div>
              <h2 className="text-2xl font-serif font-bold mb-1">Set Your Shipping Address</h2>
              <p className="text-muted-foreground text-sm">
                Welcome! Please enter your shipping address to proceed. We'll remember this for your next checkout.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="first-name" className="text-xs font-semibold uppercase tracking-wider">First Name</Label>
                  <Input
                    id="first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="h-10 rounded-none bg-muted/30"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="last-name" className="text-xs font-semibold uppercase tracking-wider">Last Name</Label>
                  <Input
                    id="last-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="h-10 rounded-none bg-muted/30"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="street-address" className="text-xs font-semibold uppercase tracking-wider">Street Address</Label>
                <Input
                  id="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, House number, street, etc."
                  required
                  className="h-10 rounded-none bg-muted/30"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="zip" className="text-xs font-semibold uppercase tracking-wider">ZIP Code</Label>
                  <Input
                    id="zip"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="6 digits"
                    maxLength={6}
                    required
                    className="h-10 rounded-none bg-muted/30"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="city" className="text-xs font-semibold uppercase tracking-wider">City</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    readOnly
                    className="h-10 rounded-none bg-muted/50 cursor-not-allowed opacity-75 font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="state" className="text-xs font-semibold uppercase tracking-wider">State</Label>
                  <Input
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                    readOnly
                    className="h-10 rounded-none bg-muted/50 cursor-not-allowed opacity-75 font-medium"
                  />
                </div>
              </div>

              {zipError && (
                <p className="text-xs text-destructive font-medium mt-1">{zipError}</p>
              )}

              <div className="space-y-1">
                <Label htmlFor="phone-number" className="text-xs font-semibold uppercase tracking-wider">Phone Number</Label>
                <Input
                  id="phone-number"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXXXXXXX"
                  required
                  className="h-10 rounded-none bg-muted/30"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 rounded-none tracking-widest uppercase font-semibold text-sm mt-2"
            >
              {isSubmitting ? "Saving Address..." : "Save & Continue"}
            </Button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
