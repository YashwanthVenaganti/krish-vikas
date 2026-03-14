import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../contexts/AuthContext";
import Profile from "../components/Profile";
import { Button } from "../components/ui/button";
import { Leaf, LogOut } from "lucide-react";

export default function HomePage() {
  const navigate = useNavigate();
  const { user, clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <Leaf size={14} className="text-white" />
            </div>
            <span className="font-semibold text-primary">KrishiVikas</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user?.name || user?.mobile || "User"}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-1">
              <LogOut size={14} /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="text-xl font-bold mb-6">
          Welcome, <span className="text-primary">{user?.name || "User"}</span> 👋
        </h1>
        <Profile />
      </main>
    </div>
  );
}