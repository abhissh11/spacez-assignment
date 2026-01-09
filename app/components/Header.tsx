'use client';

import Image from "next/image";
import Link from "next/link";
import { BadgePercent, CircleUserRound, Compass, Heart, Search, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Header() {
    const { isSignedIn, signIn, signOut } = useAuth();

    return (
        <header className="py-4 px-4 md:px-8 flex justify-between shadow-sm items-center bg-white sticky top-0 z-40">
            <div className="">
                <Link href="/">
                    <Image src="/images/logo.png" alt="Logo" width={100} height={100} />
                </Link>
            </div>

            <div className="md:hidden">
                <Menu size={24} />
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 p-2 flex justify-around items-center md:static md:w-auto md:bg-transparent md:border-none md:p-0 md:flex md:gap-6">
                <Link href="/" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 hover:text-orange-900 text-xs md:text-base"><Search size={20} />Explore</Link>
                <Link href="/" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 hover:text-orange-900 text-xs md:text-base"><BadgePercent size={20} />Offers</Link>
                <Link href="/" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 hover:text-orange-900 text-xs md:text-base"><Compass size={20} />Bookings</Link>
                <Link href="/" className="flex flex-col md:flex-row items-center gap-1 md:gap-2 hover:text-orange-900 text-xs md:text-base"><Heart size={20} />Wishlist</Link>

                <button
                    onClick={isSignedIn ? signOut : signIn}
                    className="flex flex-col md:flex-row items-center gap-1 md:gap-2 hover:text-orange-900 text-xs md:text-base text-gray-700"
                >
                    <CircleUserRound size={20} />
                    {isSignedIn ? 'Signout' : 'Signin'}
                </button>
            </div>
        </header>
    );
}