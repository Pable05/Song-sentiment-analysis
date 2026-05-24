"use client";

import Link from "next/link";
import LoginButton from "./LoginButton";

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-800 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
          <span className="text-[#1DB954]">&#9835;</span>
          <span>Sonalityfy</span>
        </Link>
        <LoginButton />
      </div>
    </nav>
  );
}
