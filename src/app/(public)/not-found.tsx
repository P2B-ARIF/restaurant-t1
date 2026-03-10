import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] bg-restaurant-bg flex items-center justify-center relative overflow-hidden">
      {/* Background 404 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <span className="font-display text-[20vw] text-gold/5 leading-none font-bold">404</span>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-xl mx-auto flex flex-col items-center">
        <h1 className="font-display italic text-4xl md:text-6xl text-white mb-4 drop-shadow-lg">Page Not Found</h1>
        <p className="font-body text-restaurant-muted text-lg font-light mb-10">
          Looks like this dish isn't on our menu. We cannot find the page you are looking for.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/">
            <Button className="bg-gold text-black hover:bg-gold-light rounded-none h-14 px-8 font-body uppercase tracking-widest text-sm transition-transform hover:scale-105 shadow-[0_0_20px_rgba(201,168,76,0.3)]">
              Back to Home →
            </Button>
          </Link>
          <Link href="/menu">
            <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-black rounded-none h-14 px-8 font-body uppercase tracking-widest text-sm transition-all hover:scale-105 bg-transparent">
              Go to Menu →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
