import { SMenuItem } from "@/types/sanity";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { Card } from "../ui/card";

// Helper components for dietary icons
const VeganIcon = () => <span title="Vegan">🌱</span>;
const VegIcon = () => <span title="Vegetarian">🥗</span>;
const SpicyIcon = () => <span title="Spicy">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">👨‍🍳</span>;
const SeasonalIcon = () => <span title="Seasonal">✨</span>;
const NewIcon = () => <span title="New">🆕</span>;
const SignatureIcon = () => <span title="Signature">⭐</span>;

export const MenuGridCard = ({
  item,
  wishlist,
  setWishlist,
}: {
  item: SMenuItem;
  wishlist: string[];
  setWishlist: (wishlist: string[]) => void;
}) => {
  const toggleWishlist = (item: SMenuItem) => {
    let currentCarts = JSON.parse(localStorage.getItem("carts") || "[]");
    const isExist = currentCarts.find((i: any) => i._id === item._id);

    if (isExist) {
      currentCarts = currentCarts.filter((i: any) => i._id !== item._id);
      toast.error(`${item.name} removed from favorites`);
    } else {
      currentCarts.push(item);
      toast.success(`${item.name} added to favorites!`);
    }
    localStorage.setItem("carts", JSON.stringify(currentCarts));
    window.dispatchEvent(new Event("wishlist-updated"));
    setWishlist(currentCarts.map((i: any) => i._id));
  };

  return (
    <Card className="bg-white border border-gray-200 hover:border-black/20 rounded-none overflow-hidden group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(201,168,76,0.05)] transition-all duration-500 h-full flex flex-col py-0">
      <div className="relative h-60 w-full overflow-hidden">
        <Image
          src={urlFor(item.image).width(600).height(400).format("webp").url()}
          alt={item.image?.alt ?? item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <div className="bg-[#0A0A0A]/80 text-green border border-gold/30 px-3 py-1 text-[10px] uppercase tracking-wider font-body backdrop-blur-sm">
            {item.category?.emoji} {item.category?.name}
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-display text-2xl text-gray-900 font-semibold mr-4">{item.name}</h3>
          <div className="text-right">
            <span className="font-display text-xl font-bold text-slate-800 shrink-0">
              ৳{item.price.toLocaleString()}
            </span>
          </div>
        </div>

        <p className="font-body text-sm font-light text-gray-700 leading-relaxed line-clamp-2 mb-6 grow">
          {item.description}
        </p>

        {item.ingredients && item.ingredients?.length > 0 && (
          <div className="flex gap-2 mb-2">
            {item?.ingredients?.map((ingredient, index) => (
              <span
                key={index}
                className="text-[10px] text-slate-800 uppercase tracking-tighter font-body border border-gray-300 p-1 px-2"
              >
                {ingredient}
              </span>
            ))}
          </div>
        )}

        <div className="w-full h-px bg-gray-300 mb-4" />

        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            {item.tags?.includes("vegan") && <VeganIcon />}
            {item.tags?.includes("vegetarian") && <VegIcon />}
            {item.tags?.includes("spicy") && <SpicyIcon />}
            {item.tags?.includes("chefs-special") && <ChefSpecialIcon />}
            {item.tags?.includes("seasonal") && <SeasonalIcon />}
            {item.tags?.includes("new") && <NewIcon />}
            {item.tags?.includes("signature") && <SignatureIcon />}
            {item.featured && <ChefSpecialIcon />}
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => toggleWishlist(item)}
              className="transition-transform active:scale-90"
            >
              <Heart
                className={`size-5 transition-colors ${
                  wishlist.includes(item._id)
                    ? "text-gray-800 fill-gray-800"
                    : "text-gray-800/40 hover:text-gray-800"
                }`}
              />
            </button>

            {item.prepTime && (
              <span className="text-xs text-gray-900 uppercase tracking-tighter font-body">
                {item.prepTime}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
