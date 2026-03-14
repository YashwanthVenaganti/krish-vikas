import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import RegisterForm from "../components/RegisterForm";
import { Leaf } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Leaf size={22} className="text-white" />
          </div>
          <span className="text-2xl font-bold text-primary">KrishiVikas</span>
        </div>
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-2">
            <CardTitle>Create Your Account</CardTitle>
            <CardDescription>Fill in your details to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}