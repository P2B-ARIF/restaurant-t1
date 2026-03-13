import { urlFor } from "@/sanity/lib/image";
import { Card } from "../ui/card";
import Image from "next/image";
import { SMenuItem } from "@/types/sanity";
import { Heart } from "lucide-react";
import { toast } from "sonner";

const VeganIcon = () => <span title="Vegan">🌱</span>;
const VegIcon = () => <span title="Vegetarian">🥗</span>;
const SpicyIcon = () => <span title="Spicy">🌶️</span>;
const ChefSpecialIcon = () => <span title="Chef's Special">👨‍🍳</span>;
const SeasonalIcon = () => <span title="Seasonal">✨</span>;
const NewIcon = () => <span title="New">🆕</span>;
const SignatureIcon = () => <span title="Signature">⭐</span>;

export const MenuListCard = ({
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
    <Card className="bg-[#161616] py-0 border-transparent hover:border-gold/30 rounded-none overflow-hidden group hover:translate-x-2 transition-all duration-300 flex flex-row h-32 items-center pr-6">
      <div className="relative h-full w-32 shrink-0 overflow-hidden">
        <Image
          src={urlFor(item.image).width(300).url()}
          alt={item.image?.alt ?? item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex flex-col justify-center grow min-w-0 pr-6">
        <h3 className="font-display text-xl text-white mb-1 truncate">
          {item.name}
        </h3>
        <p className="font-body text-sm font-light text-[#A09880] truncate">
          {item.description}
        </p>
        {item.ingredients && item.ingredients?.length > 0 && (
          <div className="flex gap-2 mt-2">
            {item?.ingredients?.map((ingredient, index) => (
              <span
                key={index}
                className="text-[10px] text-gold/60 uppercase tracking-tighter font-body border border-gold/30 p-1 px-2"
              >
                {ingredient}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2 mt-2">
          {item.tags?.includes("vegan") && <VeganIcon />}
          {item.tags?.includes("vegetarian") && <VegIcon />}
          {item.tags?.includes("spicy") && <SpicyIcon />}
          {item.tags?.includes("chefs-special") && <ChefSpecialIcon />}
          {item.tags?.includes("seasonal") && <SeasonalIcon />}
          {item.tags?.includes("new") && <NewIcon />}
          {item.tags?.includes("signature") && <SignatureIcon />}
          {item.featured && <ChefSpecialIcon />}
        </div>
      </div>
      <div className="flex items-center gap-6 shrink-0">
        <span className="font-display text-xl text-gold w-24 text-right">
          BDT {item.price.toLocaleString()}
        </span>
        <button
          onClick={() => toggleWishlist(item)}
          className="transition-transform active:scale-90"
        >
          <Heart
            className={`size-5 transition-colors ${
              wishlist.includes(item._id)
                ? "text-gold fill-gold"
                : "text-gold/40 hover:text-gold"
            }`}
          />
        </button>
        {item.prepTime && (
          <span className="text-xs text-gold/60 uppercase tracking-tighter font-body">
            {item.prepTime}
          </span>
        )}
      </div>
    </Card>
  );
};
