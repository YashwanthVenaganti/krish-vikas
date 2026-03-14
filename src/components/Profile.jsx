import { useAuthStore } from "../contexts/AuthContext";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Package, Store, MapPin, Mail, Phone, ShieldCheck } from "lucide-react";

const DUMMY_PRODUCTS = [
  {
    id: 1,
    title: "Organic Wheat Seeds",
    description: "High-yield organic wheat seeds suitable for all soil types. Certified and tested.",
    price: "1,200",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=200&fit=crop",
    category: "Seeds",
  },
  {
    id: 2,
    title: "NPK Fertilizer 50kg",
    description: "Balanced NPK fertilizer for better crop growth and higher yield output.",
    price: "850",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=200&fit=crop",
    category: "Fertilizer",
  },
  {
    id: 3,
    title: "Drip Irrigation Kit",
    description: "Complete drip irrigation kit for 1 acre. Easy to install with all fittings included.",
    price: "4,500",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=200&fit=crop",
    category: "Equipment",
  },
  {
    id: 4,
    title: "Pesticide Spray Pump",
    description: "16L battery-powered spray pump with adjustable nozzle. Lightweight and durable.",
    price: "2,300",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&h=200&fit=crop",
    category: "Equipment",
  },
  {
    id: 5,
    title: "Hybrid Tomato Seeds",
    description: "F1 hybrid tomato seeds with disease resistance. High yielding variety.",
    price: "320",
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400&h=200&fit=crop",
    category: "Seeds",
  },
  {
    id: 6,
    title: "Soil Testing Kit",
    description: "Complete soil testing kit to measure pH, nitrogen, phosphorus and potassium levels.",
    price: "999",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=200&fit=crop",
    category: "Tools",
  },
];

export default function Profile() {
  const user = useAuthStore((s) => s.user);
  const seller = user || {};

  return (
    <div className="space-y-6">

      {/* Seller Info Card */}
      <Card className="overflow-hidden">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-r from-green-600 to-emerald-400" />

        <CardContent className="pt-0 pb-6">
          {/* Avatar */}
          <div className="flex items-end gap-4 -mt-10 mb-4">
            {seller.profile_img ? (
              <img
                src={seller.profile_img}
                alt={seller.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-primary border-4 border-white shadow-md flex items-center justify-center text-white text-3xl font-bold">
                {(seller.name || "U")[0].toUpperCase()}
              </div>
            )}
            <div className="pb-1">
              <h2 className="text-lg font-bold leading-tight">{seller.name || "User"}</h2>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <ShieldCheck size={11} className="text-green-600" /> Verified Seller
              </p>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {seller.company_name && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Store size={14} className="text-primary shrink-0" />
                <span className="truncate">{seller.company_name}</span>
              </div>
            )}
            {seller.email && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail size={14} className="text-primary shrink-0" />
                <span className="truncate">{seller.email}</span>
              </div>
            )}
            {seller.mobile && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone size={14} className="text-primary shrink-0" />
                <span>{seller.mobile}</span>
              </div>
            )}
            {(seller.address || seller.city_name) && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={14} className="text-primary shrink-0" />
                <span className="truncate">{seller.address || seller.city_name}</span>
              </div>
            )}
          </div>

          {/* GST / PAN */}
          {(seller.gst_no || seller.pan_no) && (
            <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
              {seller.gst_no && (
                <span className="text-xs bg-green-50 border border-green-200 text-green-700 rounded-md px-2 py-1">
                  GST: {seller.gst_no}
                </span>
              )}
              {seller.pan_no && (
                <span className="text-xs bg-blue-50 border border-blue-200 text-blue-700 rounded-md px-2 py-1">
                  PAN: {seller.pan_no}
                </span>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Products Section */}
      <div>
        <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
          <Package size={16} className="text-primary" />
          Products / Posts
          <Badge variant="secondary">{DUMMY_PRODUCTS.length}</Badge>
          <span className="text-xs text-muted-foreground font-normal ml-auto">Sample Listings</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DUMMY_PRODUCTS.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-36 object-cover"
              />
              <CardContent className="pt-3 pb-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-semibold text-sm leading-tight">{product.title}</h4>
                  <Badge variant="outline" className="text-xs shrink-0">{product.category}</Badge>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {product.description}
                </p>
                <p className="text-base font-bold text-primary">₹{product.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}