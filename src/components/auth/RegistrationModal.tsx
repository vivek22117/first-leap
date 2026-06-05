import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { login, verifyOtp, isUserAlreadyExists, fetchUserDetails } from "@/api/service";

interface RegistrationModalProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  mode?: "login" | "signup";
}

const RegistrationModal = ({
  isOpen = false,
  onOpenChange,
  mode = "signup",
}: RegistrationModalProps) => {
  const [currentMode, setCurrentMode] = useState<"login" | "signup">(mode);
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Update currentMode when mode prop changes
  React.useEffect(() => {
    setCurrentMode(mode);
  }, [mode]);

  const handleClose = () => {
    if (onOpenChange) {
      onOpenChange(false);
    }
    // Reset state when closing
    setStep("phone");
    setPhoneNumber("");
    setOtp("");
    setError("");
  };

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      setError("Please enter a valid phone number");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      console.log("Current mode:", currentMode);
      
      // Check if user exists for both login and signup modes
      console.log("Step 1: Checking if user exists...");
      const userExistsResponse = await isUserAlreadyExists(phoneNumber);
      console.log("User exists response:", userExistsResponse);
      
      const userExists = userExistsResponse.data === true;
      console.log("User exists:", userExists);
      
      // For login mode: If user doesn't exist, show error
      if (currentMode === "login" && !userExists) {
        setError("User not found. Please sign up first.");
        setIsLoading(false);
        return;
      }
      
      // For signup mode: If user already exists, redirect to profile
      if (currentMode === "signup" && userExists) {
        console.log("User already exists, redirecting to login flow...");
        // Store phone number for later use
        const phoneWithCountryCode = phoneNumber.startsWith("91") ? phoneNumber : `91${phoneNumber}`;
        localStorage.setItem("phone", phoneWithCountryCode);
        
        // Send OTP and proceed with login flow instead
        const response = await login(phoneNumber);
        console.log("OTP sent successfully:", response);
        setCurrentMode("login"); // Switch to login mode
        setStep("otp");
        setError("Account already exists. Please verify OTP to login.");
        setIsLoading(false);
        return;
      }
      
      console.log("Step 2: Proceeding to send OTP");

      // Step 3: Send OTP
      console.log("Step 3: Sending OTP...");
      const response = await login(phoneNumber);
      console.log("OTP sent successfully:", response);
      setStep("otp");
    } catch (err) {
      console.error("Failed to send OTP:", err);
      setError("Failed to send OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press for phone input
  const handlePhoneKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isLoading) {
      handleSendOtp();
    }
  };

  // Handle Enter key press for OTP input
  const handleOtpKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isLoading) {
      handleVerifyOtp();
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 5) {
      setError("Please enter a valid 5-digit OTP");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const data = {
        phone: phoneNumber,
        otp: otp,
      };

      // Step 4: Verify OTP
      console.log("Step 4: Verifying OTP...");
      const response = await verifyOtp(data);
      console.log("OTP verified successfully:", response);

      // Add country code prefix for phone number storage
      const phoneWithCountryCode = phoneNumber.startsWith("91") ? phoneNumber : `91${phoneNumber}`;

      // Store authentication data - use only "phone" key with country code
      localStorage.setItem("authToken", response.token || "authenticated");
      localStorage.setItem("phone", phoneWithCountryCode);
      localStorage.setItem("isAuthenticated", "true");

      if (currentMode === "login") {
        // Step 5: For login, fetch user details and redirect to profile
        try {
          console.log("Step 5: Fetching user details...");
          const userDetailsResponse = await fetchUserDetails(phoneNumber);
          console.log("User details fetched:", userDetailsResponse);
          
          // Store user profile data
          if (userDetailsResponse.data) {
            localStorage.setItem("userProfile", JSON.stringify(userDetailsResponse.data));
          }
          
          // Redirect to profile
          if (onOpenChange) onOpenChange(false);
          navigate("/profile");
        } catch (err) {
          console.error("Error fetching user details:", err);
          setError("Error loading user profile. Please try again.");
        }
      } else {
        // For signup, redirect to onboarding
        if (onOpenChange) onOpenChange(false);
        navigate("/onboarding");
      }
    } catch (err) {
      console.error("Failed to verify OTP:", err);
      setError("Invalid OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = () => {
    setCurrentMode(currentMode === "login" ? "signup" : "login");
    setStep("phone");
    setPhoneNumber("");
    setOtp("");
    setError("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-semibold text-gray-800">
            {currentMode === "login" ? "Login to FirstLeap" : "Join FirstLeap"}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col space-y-4 py-4">
          {step === "phone" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your 10-digit mobile number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  onKeyPress={handlePhoneKeyPress}
                  className="border-gray-300"
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <Button
                onClick={handleSendOtp}
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? "Sending..." : "Send OTP"}
              </Button>

              <div className="text-center space-y-2">
                <p className="text-sm text-gray-500">
                  {currentMode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-blue-600"
                    onClick={switchMode}
                  >
                    {currentMode === "login" ? "Sign Up" : "Login"}
                  </Button>
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 5-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  onKeyPress={handleOtpKeyPress}
                  maxLength={5}
                  className="border-gray-300 text-center text-lg tracking-widest"
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <div className="flex flex-col space-y-2">
                <Button
                  onClick={handleVerifyOtp}
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {isLoading ? "Verifying..." : `${currentMode === "login" ? "Login" : "Verify & Sign Up"}`}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setStep("phone")}
                  className="w-full"
                >
                  Back
                </Button>
              </div>

              <div className="text-center">
                <Button
                  variant="link"
                  onClick={handleSendOtp}
                  disabled={isLoading}
                  className="text-blue-600"
                >
                  Resend OTP
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RegistrationModal;