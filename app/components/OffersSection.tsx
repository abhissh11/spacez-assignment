'use client';

import React from 'react';
import { useAuth } from '../context/AuthContext';
import CouponCard from './CouponCard';

import SignedOutPromos from './SignedOutPromos';
import { ShoppingBag, Hammer, CreditCard } from 'lucide-react';

export default function OffersSection() {
    const { isSignedIn, signIn } = useAuth();
    const [activeTab, setActiveTab] = React.useState('giftcards');

    const signedInCoupons = [
        {
            amount: "₹1500",
            code: "MYNTRA",
            description: "Get this gift voucher on booking above ₹2000",
            bgColor: "#D5006D",
            actionLabel: "Collect",
            logo: <ShoppingBag size={20} className="text-[#D5006D]" />
        },
        {
            amount: "₹1000",
            code: "HAMMER",
            description: "Get this gift voucher on booking above ₹1500",
            bgColor: "#000000",
            actionLabel: "Collect",
            logo: <Hammer size={20} className="text-black" />
        },
        {
            amount: "10% OFF",
            code: "HDFC BANK",
            description: "Get 10% off on booking above ₹1500",
            bgColor: "#1D4ED8",
            actionLabel: "Collect",
            logo: <CreditCard size={20} className="text-[#1D4ED8]" />
        }
    ];

    const coupons = [
        {
            amount: "₹1,500",
            code: "LONGSTAY",
            description: "15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
        },
        {
            amount: "₹3,000",
            code: "EARLYBIRD",
            description: "15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
        },
        {
            amount: "Flat 10%",
            code: "RUSHDEAL",
            description: "15% off when you book for 5 days or more and 20% off when you book for 30 days or more."
        }
    ];

    const renderSignedInContent = () => {
        // Tab: Giftcards (Default)
        if (activeTab === 'giftcards') {
            return (
                <>
                    {/* Sitewide Coupons */}
                    <div className="mb-8">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Sitewide coupons:</h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {coupons.map((coupon, index) => (
                                <CouponCard
                                    key={`sitewide-${index}`}
                                    amount={coupon.amount}
                                    code={coupon.code}
                                    description={coupon.description}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="mt-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Collect range of these:</h3>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {signedInCoupons.map((coupon, index) => (
                                <CouponCard
                                    key={`voucher-${index}`}
                                    amount={coupon.amount}
                                    code={coupon.code}
                                    description={coupon.description}
                                    bgColor={coupon.bgColor}
                                    actionLabel={coupon.actionLabel}
                                    logo={coupon.logo}
                                />
                            ))}
                        </div>
                    </div>
                </>
            );
        }

        // Tab: Coupons ("Just the CouponCards")
        if (activeTab === 'coupons') {
            return (
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Sitewide coupons:</h3>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {coupons.map((coupon, index) => (
                            <CouponCard
                                key={`sitewide-${index}`}
                                amount={coupon.amount}
                                code={coupon.code}
                                description={coupon.description}
                            />
                        ))}
                    </div>
                </div>
            );
        }

        // Tab: Payment Offers 
        if (activeTab === 'payment_offers') {
            const hdfcOffer = signedInCoupons.find(c => c.code.includes("HDFC"));
            return (
                <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Payment offers:</h3>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {hdfcOffer && (
                            <CouponCard
                                key="hdfc-offer"
                                amount={hdfcOffer.amount}
                                code={hdfcOffer.code}
                                description={hdfcOffer.description}
                                bgColor={hdfcOffer.bgColor}
                                actionLabel={hdfcOffer.actionLabel}
                                logo={hdfcOffer.logo}
                            />
                        )}
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="bg-white">
            {/* Auth Block Header */}
            <div className="p-4 border-b border-gray-100">
                {isSignedIn ? (
                    <div>
                        <h2 className="text-xl font-bold mb-2">Offers</h2>
                        <p className="text-gray-600 mb-4">Book directly with us to get exclusive benefits</p>
                        <div className="flex gap-6 border-b border-gray-200">
                            <button
                                onClick={() => setActiveTab('giftcards')}
                                className={`pb-2 border-b-2 font-medium ${activeTab === 'giftcards' ? 'border-black text-black' : 'border-transparent text-gray-700 hover:border-black'}`}
                            >
                                Giftcards
                            </button>
                            <button
                                onClick={() => setActiveTab('coupons')}
                                className={`pb-2 border-b-2 font-medium ${activeTab === 'coupons' ? 'border-black text-black' : 'border-transparent text-gray-700 hover:border-black'}`}
                            >
                                Coupons
                            </button>
                            <button
                                onClick={() => setActiveTab('payment_offers')}
                                className={`pb-2 border-b-2 font-medium ${activeTab === 'payment_offers' ? 'border-black text-black' : 'border-transparent text-gray-700 hover:border-black'}`}
                            >
                                Payment Offers
                            </button>
                        </div>
                    </div>
                ) : (
                    <div>
                        <h2 className="text-xl font-bold mb-2">Offers</h2>
                        <p className="text-gray-600 mb-4">Sign in to unlock exclusive additional rewards</p>
                        <button
                            onClick={signIn}
                            className="w-full md:w-[300px] cursor-pointer bg-[#C07040] text-white py-3 rounded-md font-medium text-lg hover:bg-[#a05a30] transition-colors"
                        >
                            Sign in
                        </button>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="p-4 pb-24 md:pb-4 bg-gray-50">
                {!isSignedIn ? (
                    <>
                        {/* Signed Out View - Default (Sitewide + Promo Blocks) */}
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-4">Sitewide coupons:</h3>
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {coupons.map((coupon, index) => (
                                    <CouponCard
                                        key={`sitewide-${index}`}
                                        amount={coupon.amount}
                                        code={coupon.code}
                                        description={coupon.description}
                                    />
                                ))}
                            </div>
                        </div>
                        <SignedOutPromos />
                    </>
                ) : (
                    // Signed In View - Controlled by Tabs
                    renderSignedInContent()
                )}
            </div>
        </div>
    );
}
