import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Smartphone, KeyRound } from "lucide-react";
import { sendOtp, loginCheck } from "../services/api";
import { useAuthStore } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { Spinner } from "./ui/spinner";

export default function LoginForm() {
    const navigate = useNavigate();
    const setAuth = useAuthStore((s) => s.setAuth);

    const [step, setStep] = useState("mobile");
    const [mobile, setMobile] = useState("");
    const [receivedOtp, setReceivedOtp] = useState(null);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const {
        register: regMobile,
        handleSubmit: handleMobileSubmit,
        formState: { errors: mobileErrors },
    } = useForm();

    const {
        register: regOtp,
        handleSubmit: handleOtpSubmit,
        formState: { errors: otpErrors },
    } = useForm();

    const sendOtpMutation = useMutation({
        mutationFn: (mob) => sendOtp(mob),
        onSuccess: (res) => {
            // OTP is nested at res.data.result.response.otp and is Base64 encoded
            const encodedOtp = res.data?.result?.response?.otp;

            if (!encodedOtp) {
                setErrorMsg("OTP not received. Please try again.");
                return;
            }

            // Decode Base64 → actual OTP digits
            const decodedOtp = atob(encodedOtp);

            console.log("Encoded OTP:", encodedOtp);
            console.log("Decoded OTP:", decodedOtp);

            setReceivedOtp(decodedOtp.trim());
            setStep("otp");
            setSuccessMsg("OTP sent successfully to your mobile!");
            setErrorMsg("");
        },
        onError: (err) => {
            setErrorMsg(err?.response?.data?.message || "Failed to send OTP. Try again.");
            setSuccessMsg("");
        },
    });

    const loginMutation = useMutation({
        mutationFn: (mob) => loginCheck(mob),
        onSuccess: (res) => {
            console.log("Login response:", res);

            const result = res.data?.result;
            const token = result?.response?.token;
            const user = result?.response;

            console.log("Token:", token);
            console.log("User:", user);

            if (user) {
                const authToken = token || String(user.id);
                setAuth(authToken, user);
                navigate("/home");
            } else {
                navigate("/register", { state: { mobile } });
            }
        },
        onError: (err) => {
            const status = err?.response?.status;
            if (status === 404 || status === 422) {
                navigate("/register", { state: { mobile } });
            } else {
                setErrorMsg(err?.response?.data?.message || "Login failed. Try again.");
            }
        },
    }) ;
    

    const onSendOtp = ({ mobile: mob }) => {
        setMobile(mob);
        setErrorMsg("");
        sendOtpMutation.mutate(mob);
    };

    const onVerifyOtp = ({ otp }) => {
        setErrorMsg("");
        if (String(otp).trim() !== String(receivedOtp).trim()) {
            setErrorMsg("Incorrect OTP. Please try again.");
            return;
        }
        loginMutation.mutate(mobile);
    };

    const isLoading = sendOtpMutation.isPending || loginMutation.isPending;

    return (
        <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span
                    className={`flex items-center gap-1 ${step === "mobile" ? "text-primary font-semibold" : "text-green-600"
                        }`}
                >
                    <Smartphone size={14} /> Mobile
                </span>
                <span className="text-gray-300">›</span>
                <span
                    className={`flex items-center gap-1 ${step === "otp" ? "text-primary font-semibold" : ""
                        }`}
                >
                    <KeyRound size={14} /> Verify OTP
                </span>
            </div>

            {errorMsg && (
                <Alert variant="destructive">
                    <AlertDescription>{errorMsg}</AlertDescription>
                </Alert>
            )}
            {successMsg && (
                <Alert>
                    <AlertDescription>{successMsg}</AlertDescription>
                </Alert>
            )}

            {/* Step 1 — Mobile Input */}
            {step === "mobile" && (
                <form onSubmit={handleMobileSubmit(onSendOtp)} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="mobile">Mobile Number</Label>
                        <Input
                            id="mobile"
                            type="tel"
                            placeholder="Enter 10-digit mobile number"
                            maxLength={10}
                            {...regMobile("mobile", {
                                required: "Mobile number is required",
                                pattern: {
                                    value: /^[6-9]\d{9}$/,
                                    message: "Enter a valid 10-digit mobile number",
                                },
                            })}
                        />
                        {mobileErrors.mobile && (
                            <p className="text-xs text-destructive">{mobileErrors.mobile.message}</p>
                        )}
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {sendOtpMutation.isPending ? (
                            <>
                                <Spinner className="mr-2 text-white" /> Sending OTP…
                            </>
                        ) : (
                            "Send OTP"
                        )}
                    </Button>
                </form>
            )}

            {/* Step 2 — OTP Verification */}
            {step === "otp" && (
                <form onSubmit={handleOtpSubmit(onVerifyOtp)} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="otp">Enter OTP</Label>
                        <Input
                            id="otp"
                            type="text"
                            placeholder="Enter OTP sent to your mobile"
                            maxLength={6}
                            {...regOtp("otp", {
                                required: "OTP is required",
                                minLength: { value: 4, message: "OTP must be at least 4 digits" },
                            })}
                        />
                        {otpErrors.otp && (
                            <p className="text-xs text-destructive">{otpErrors.otp.message}</p>
                        )}
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {loginMutation.isPending ? (
                            <>
                                <Spinner className="mr-2 text-white" /> Verifying…
                            </>
                        ) : (
                            "Verify & Login"
                        )}
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        className="w-full text-sm"
                        onClick={() => {
                            setStep("mobile");
                            setSuccessMsg("");
                            setErrorMsg("");
                        }}
                    >
                        ← Change Mobile Number
                    </Button>
                </form>
            )}
        </div>
    );
}