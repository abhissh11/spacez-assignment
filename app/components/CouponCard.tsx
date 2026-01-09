'use client';

import React from 'react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';

interface CouponCardProps {
    amount: string;
    code: string;
    description: string;
    minBooking?: string;
    bgColor?: string;
    actionLabel?: string;
    logo?: React.ReactNode;
    isVertical?: boolean;
}

export default function CouponCard({
    amount,
    code,
    description,
    bgColor = "#C07040",
    actionLabel = "Copy",
    logo
}: CouponCardProps) {
    const handleAction = () => {
        if (actionLabel === "Copy") {
            navigator.clipboard.writeText(code);
            toast.success(`Coupon code ${code} copied!`);
        } else {
            toast.success(`${code} offer collected!`);
        }
    };

    return (
        <div className="flex w-full mb-4 shadow-sm overflow-hidden rounded-md h-40 border border-gray-100">
            {/* Left Strip - Ticket Stub */}
            <div
                className="text-white w-24 flex flex-col items-center justify-center relative relative-ticket-left transition-colors"
                style={{ backgroundColor: bgColor }}
            >
                <div className="font-bold text-2xl tracking-widest" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                    {amount}
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-[2px] border-l-2 border-dashed border-white/40 my-1"></div>
            </div>

            {/* Right Content */}
            <div className="bg-[#FCF8F5] flex-1 p-4 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                        {logo && <div className="w-6 h-6">{logo}</div>}
                        <h3 className="text-xl font-bold text-gray-800 tracking-wide">{code}</h3>
                    </div>
                    <button
                        onClick={handleAction}
                        className="flex items-center gap-1 font-bold transition-colors"
                        style={{ color: bgColor }}
                    >
                        {actionLabel === "Copy" && <Copy size={16} />}
                        {actionLabel}
                    </button>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mt-1">
                    {description}
                </p>

                <div className="border-t border-gray-200 pt-2 mt-2">
                    <button className="text-gray-500 font-bold text-sm hover:text-gray-700">Read more</button>
                </div>
            </div>
        </div>
    );
}
