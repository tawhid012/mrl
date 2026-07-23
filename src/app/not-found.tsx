import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-6 text-center">
        <p className="label mb-4">Error 404</p>
        <h1 className="font-display text-[clamp(4rem,10vw,8rem)] font-bold text-[#111111] leading-none mb-6">
          Lost.
        </h1>
        <p className="text-[#666] text-large font-light max-w-md mb-10">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link 
          href="/" 
          className="inline-flex px-8 py-4 bg-[#111111] text-white font-medium rounded-full hover:bg-[#C8A03B] transition-colors"
        >
          Return Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
