import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { User, Phone, CreditCard, ShieldCheck, Clock, AlertCircle, UserCircle, Target } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import type { Token, VisitPurpose } from "../types";

interface TokenFormProps {
  onSubmit: (data: { mobileNumber: string; loanAccountNumber: string; name: string; customerType: "new" | "existing"; visitPurpose: string }) => void;
  existingTokens: Token[];
  visitPurposes: VisitPurpose[];
}

export function TokenForm({ onSubmit, existingTokens, visitPurposes }: TokenFormProps) {
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [customerType, setCustomerType] = useState<"new" | "existing">("new");
  const [loanAccountNumber, setLoanAccountNumber] = useState("");
  const [visitPurpose, setVisitPurpose] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [activeToken, setActiveToken] = useState<Token | null>(null);
  
  // OTP states
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);

  // Get only active visit purposes
  const activeVisitPurposes = visitPurposes.filter((vp) => vp.isActive);

  // Check for active token whenever mobile number changes and is verified
  useEffect(() => {
    if (otpVerified && mobileNumber) {
      const foundActiveToken = existingTokens.find(
        (token) =>
          token.mobileNumber === mobileNumber &&
          (token.status === "waiting" || token.status === "in-service")
      );
      setActiveToken(foundActiveToken || null);
    }
  }, [otpVerified, mobileNumber, existingTokens]);

  // Start countdown timer
  const startResendTimer = () => {
    setResendTimer(30);
    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const validateBasicInfo = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!mobileNumber) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!/^\d{10}$/.test(mobileNumber)) {
      newErrors.mobileNumber = "Mobile number must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!mobileNumber) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!/^\d{10}$/.test(mobileNumber)) {
      newErrors.mobileNumber = "Mobile number must be 10 digits";
    }

    // Loan account number is mandatory for existing customers
    if (customerType === "existing") {
      if (!loanAccountNumber.trim()) {
        newErrors.loanAccountNumber = "Loan account number is required for existing customers";
      } else if (loanAccountNumber.length < 6) {
        newErrors.loanAccountNumber = "Invalid account number (min 6 characters)";
      }
    } else {
      // For new customers, validate if they entered something
      if (loanAccountNumber && loanAccountNumber.length < 6) {
        newErrors.loanAccountNumber = "Invalid account number (min 6 characters)";
      }
    }

    // Visit purpose is mandatory
    if (!visitPurpose) {
      newErrors.visitPurpose = "Please select a visit purpose";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOtp = () => {
    if (validateBasicInfo()) {
      // Generate a random 6-digit OTP
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(newOtp);
      setOtpSent(true);
      setOtp("");
      startResendTimer();
      
      // For demo purposes, show the OTP in console
      console.log("OTP sent to", mobileNumber, ":", newOtp);
      
      // In production, this would call an API to send SMS
      alert(`OTP sent to ${mobileNumber}\n\nFor demo: Your OTP is ${newOtp}`);
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      setErrors({ ...errors, otp: "Please enter 6-digit OTP" });
      return;
    }

    setIsVerifying(true);
    
    // Simulate API call delay
    setTimeout(() => {
      if (otp === generatedOtp) {
        setOtpVerified(true);
        setErrors({ ...errors, otp: "" });
        alert("Mobile number verified successfully!");
      } else {
        setErrors({ ...errors, otp: "Invalid OTP. Please try again." });
      }
      setIsVerifying(false);
    }, 500);
  };

  const handleResendOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setOtp("");
    setErrors({ ...errors, otp: "" });
    startResendTimer();
    
    console.log("OTP resent to", mobileNumber, ":", newOtp);
    alert(`OTP resent to ${mobileNumber}\n\nFor demo: Your OTP is ${newOtp}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!otpVerified) {
      setErrors({ ...errors, otp: "Please verify your mobile number first" });
      return;
    }

    if (validateForm()) {
      onSubmit({ name, mobileNumber, loanAccountNumber, customerType, visitPurpose });
      // Reset form
      setName("");
      setMobileNumber("");
      setCustomerType("new");
      setLoanAccountNumber("");
      setVisitPurpose("");
      setOtp("");
      setOtpSent(false);
      setOtpVerified(false);
      setGeneratedOtp("");
      setErrors({});
    }
  };

  const handleChangeMobile = () => {
    setOtpSent(false);
    setOtpVerified(false);
    setOtp("");
    setGeneratedOtp("");
    setErrors({});
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          Visitor Registration
        </CardTitle>
        <CardDescription>Please fill in your details to get a token</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">
              Full Name <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10"
                disabled={otpSent}
                required
              />
            </div>
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="mobile">
              Mobile Number <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="mobile"
                type="tel"
                placeholder="10-digit mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="pl-10"
                disabled={otpSent}
                required
              />
              {otpVerified && (
                <ShieldCheck className="absolute right-3 top-3 h-4 w-4 text-green-500" />
              )}
            </div>
            {errors.mobileNumber && <p className="text-sm text-red-500">{errors.mobileNumber}</p>}
            
            {/* OTP Section */}
            {!otpSent && !otpVerified && (
              <Button
                type="button"
                onClick={handleSendOtp}
                variant="outline"
                className="w-full"
                size="sm"
              >
                Send OTP
              </Button>
            )}

            {otpSent && !otpVerified && (
              <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 text-sm text-blue-700">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Enter OTP sent to {mobileNumber}</span>
                </div>
                
                <div className="flex justify-center">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                {errors.otp && <p className="text-sm text-red-500 text-center">{errors.otp}</p>}

                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={handleVerifyOtp}
                    disabled={otp.length !== 6 || isVerifying}
                    className="flex-1"
                    size="sm"
                  >
                    {isVerifying ? "Verifying..." : "Verify OTP"}
                  </Button>
                  <Button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resendTimer > 0}
                    variant="outline"
                    size="sm"
                  >
                    {resendTimer > 0 ? (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {resendTimer}s
                      </span>
                    ) : (
                      "Resend"
                    )}
                  </Button>
                </div>

                <Button
                  type="button"
                  onClick={handleChangeMobile}
                  variant="ghost"
                  size="sm"
                  className="w-full"
                >
                  Change Mobile Number
                </Button>
              </div>
            )}

            {otpVerified && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200 flex items-center justify-between">
                <span className="text-sm text-green-700 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  Mobile number verified
                </span>
                <Button
                  type="button"
                  onClick={handleChangeMobile}
                  variant="ghost"
                  size="sm"
                >
                  Change
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>
              Customer Type <span className="text-red-500">*</span>
            </Label>
            <RadioGroup
              value={customerType}
              onValueChange={(value) => {
                setCustomerType(value as "new" | "existing");
                setLoanAccountNumber("");
                setErrors({ ...errors, loanAccountNumber: "" });
              }}
              className="flex gap-4"
              disabled={!otpVerified}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="new" id="new" disabled={!otpVerified} />
                <Label htmlFor="new" className="cursor-pointer flex items-center gap-2">
                  <UserCircle className="w-4 h-4" />
                  New Customer
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="existing" id="existing" disabled={!otpVerified} />
                <Label htmlFor="existing" className="cursor-pointer flex items-center gap-2">
                  <UserCircle className="w-4 h-4" />
                  Existing Customer
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="loanAccount">
              Loan Account Number
              {customerType === "existing" && <span className="text-red-500"> *</span>}
            </Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="loanAccount"
                type="text"
                placeholder={
                  customerType === "existing"
                    ? "Enter your loan account number (required)"
                    : "Enter your loan account number (optional)"
                }
                value={loanAccountNumber}
                onChange={(e) => setLoanAccountNumber(e.target.value.toUpperCase())}
                className="pl-10"
                disabled={!otpVerified}
                required={customerType === "existing"}
              />
            </div>
            {errors.loanAccountNumber && <p className="text-sm text-red-500">{errors.loanAccountNumber}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="visitPurpose">
              Visit Purpose <span className="text-red-500">*</span>
            </Label>
            <Select
              value={visitPurpose}
              onValueChange={(value) => setVisitPurpose(value)}
              disabled={!otpVerified}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select visit purpose" />
              </SelectTrigger>
              <SelectContent>
                {activeVisitPurposes.map((vp) => (
                  <SelectItem key={vp.id} value={vp.id}>
                    <Target className="w-4 h-4 mr-2" />
                    {vp.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.visitPurpose && <p className="text-sm text-red-500">{errors.visitPurpose}</p>}
          </div>

          {activeToken && (
            <Card className="border-orange-300 bg-orange-50">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-orange-900 mb-2">
                      You Already Have an Active Token
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-orange-800">Your Token:</span>
                        <span className="text-lg font-bold text-orange-900">{activeToken.tokenNumber}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-orange-800">Status:</span>
                        <Badge 
                          variant="outline" 
                          className={
                            activeToken.status === "in-service" 
                              ? "bg-blue-50 text-blue-700 border-blue-300" 
                              : "bg-yellow-50 text-yellow-700 border-yellow-300"
                          }
                        >
                          {activeToken.status === "in-service" ? "In Service" : "Waiting"}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-xs text-orange-700 mt-3 p-2 bg-orange-100 rounded border border-orange-200">
                      Please wait for your current token to be completed before requesting a new one.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Button type="submit" className="w-full" disabled={!otpVerified || !!activeToken}>
            Get Token
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}