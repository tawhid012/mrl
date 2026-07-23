import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";

export function Footer() {
  return (
    <footer className="relative bg-[#090909] py-16 border-t border-white/5 w-full z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <FadeIn>
          <div className="flex flex-col md:flex-row items-start justify-between gap-12 md:gap-6">
            
            <div className="flex flex-col items-start">
              <Link href="/" className="font-sora text-2xl font-bold tracking-widest text-white mb-4 hover:opacity-80 transition-opacity">
                MRL.
              </Link>
              <p className="font-inter text-xs text-zinc-500 max-w-sm leading-relaxed mb-2">
                Establish trust, authority, and professional guidance. Educating the next generation of traders.
              </p>
              <p className="font-inter text-[10px] text-zinc-600">
                &copy; {new Date().getFullYear()} Mehbubur Rahman Laskar. All rights reserved.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-x-16 gap-y-8">
              <div className="flex flex-col gap-3">
                <span className="font-inter text-xs font-semibold text-white uppercase tracking-wider">Navigation</span>
                <Link href="/" className="font-inter text-xs text-zinc-500 hover:text-white transition-colors">Home</Link>
                <Link href="/aipf" className="font-inter text-xs text-zinc-500 hover:text-white transition-colors">AIPF.Finance</Link>
                <Link href="/insights" className="font-inter text-xs text-zinc-500 hover:text-white transition-colors">Insights</Link>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-inter text-xs font-semibold text-white uppercase tracking-wider">Partnership</span>
                <span className="font-inter text-xs text-zinc-500">Currently Working with AIPF.Finance</span>
                <Link href="/aipf" className="font-inter text-xs text-accent hover:text-white transition-colors flex items-center gap-1">
                  Learn More <span className="text-[10px]">&rarr;</span>
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-inter text-xs font-semibold text-white uppercase tracking-wider">System</span>
                <Link href="/admin" className="font-inter text-xs text-zinc-600 hover:text-white transition-colors">Admin Portal</Link>
              </div>
            </div>

          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
