import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Upload, User } from "lucide-react";
import { registerUser } from "../services/api";
import { useAuthStore } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { Spinner } from "./ui/spinner";

export default function RegisterForm() {
    const navigate = useNavigate();
    const location = useLocation();
    const setAuth = useAuthStore((s) => s.setAuth);
    const prefillMobile = location.state?.mobile || "";

    const [errorMsg, setErrorMsg] = useState("");
    const [previewUrl, setPreviewUrl] = useState(null);
    const fileRef = useRef(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            mobile: prefillMobile,
            user_type_id: 1,
            login_via: "ANDROID",
            location_id: 132050,
        },
    });

    const registerMutation = useMutation({
        mutationFn: (data) => registerUser(data),
        onSuccess: (res) => {
            console.log("Registration response:", res);

            const result = res.data?.result;
            const token = result?.token;
            const user = result?.response;

            console.log("Token:", token);
            console.log("User:", user);

            if (user) {
                // API returns empty token on register, so generate a session key
                // Store user id as token fallback if token is empty
                const authToken = token || String(user.id);
                setAuth(authToken, user);
                navigate("/home");
            } else {
                setErrorMsg("Registration failed. No user data received.");
            }
        },
        onError: (err) => {
            console.log("Registration error:", err?.response);
            setErrorMsg(err?.response?.data?.message || "Registration failed. Please try again.");
        },
    });

    const onSubmit = (values) => {
        setErrorMsg("");
        const fd = new FormData();
        Object.entries(values).forEach(([k, v]) => {
            if (v !== undefined && v !== null && v !== "") fd.append(k, v);
        });
        const file = fileRef.current?.files?.[0];
        if (file) fd.append("profile_image", file);
        registerMutation.mutate(fd);
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) setPreviewUrl(URL.createObjectURL(file));
    };

    const Field = ({ id, label, type = "text", placeholder, validation, className = "" }) => (
        <div className={`space-y-1 ${className}`}>
            <Label htmlFor={id}>{label}</Label>
            <Input id={id} type={type} placeholder={placeholder} {...register(id, validation)} />
            {errors[id] && <p className="text-xs text-destructive">{errors[id].message}</p>}
        </div>
    );

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {errorMsg && (
                <Alert variant="destructive">
                    <AlertDescription>{errorMsg}</AlertDescription>
                </Alert>
            )}

            {/* Profile Image Upload */}
            <div className="flex flex-col items-center gap-3">
                <div
                    className="w-24 h-24 rounded-full border-2 border-dashed border-primary flex items-center justify-center cursor-pointer overflow-hidden bg-muted hover:bg-accent transition-colors"
                    onClick={() => fileRef.current?.click()}
                >
                    {previewUrl ? (
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <div className="flex flex-col items-center text-muted-foreground">
                            <Upload size={20} />
                            <span className="text-xs mt-1">Upload</span>
                        </div>
                    )}
                </div>
                <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                />
                <p className="text-xs text-muted-foreground">Profile Photo</p>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field id="name" label="Full Name *" placeholder="John Doe"
                    validation={{ required: "Name is required" }} />

                <Field id="mobile" label="Mobile *" type="tel" placeholder="9876543210"
                    validation={{
                        required: "Mobile is required",
                        pattern: { value: /^[6-9]\d{9}$/, message: "Invalid mobile number" },
                    }} />

                <Field id="email" label="Email *" type="email" placeholder="john@example.com"
                    validation={{
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
                    }} />

                <Field id="company_name" label="Company Name *" placeholder="Acme Pvt Ltd"
                    validation={{ required: "Company name is required" }} />

                <Field id="gst_no" label="GST Number *" placeholder="22ABCDE1234F1Z5"
                    validation={{
                        required: "GST number is required",
                        pattern: {
                            value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                            message: "Invalid GST format",
                        },
                    }} />

                <Field id="pan_no" label="PAN Number *" placeholder="ABCDE1234F"
                    validation={{
                        required: "PAN is required",
                        pattern: { value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, message: "Invalid PAN format" },
                    }} />

                <Field id="location_id" label="Location ID *" type="number" placeholder="132050"
                    validation={{ required: "Location ID is required" }} />

                {/* Login Via */}
                <div className="space-y-1">
                    <Label htmlFor="login_via">Login Via *</Label>
                    <select
                        id="login_via"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        {...register("login_via", { required: "Required" })}
                    >
                        <option value="ANDROID">ANDROID</option>
                        <option value="IOS">IOS</option>
                    </select>
                    {errors.login_via && (
                        <p className="text-xs text-destructive">{errors.login_via.message}</p>
                    )}
                </div>
            </div>

            {/* Optional Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t pt-4">
                <p className="col-span-full text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    Optional
                </p>
                <Field id="firebase_token" label="Firebase Token" placeholder="Optional" />
                <Field id="installation_id" label="Installation ID" placeholder="Optional" />
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={registerMutation.isPending}>
                {registerMutation.isPending
                    ? <><Spinner className="mr-2 text-white" /> Registering…</>
                    : <><User size={16} className="mr-2" /> Create Account</>}
            </Button>
        </form>
    );
}