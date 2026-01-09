import Image from "next/image";

export default function SignedOutPromos() {
    return (
        <div className="grid gap-6 md:grid-cols-2 mt-6">
            {/* Bonus Gift Cards */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Bonus gift cards:</h3>

                <div className="bg-[#FAF5F0] p-4 rounded-md mb-4 flex items-center justify-between">
                    <div>
                        <p className="text-[#A05A30] font-bold text-sm">Assured vouchers up to</p>
                        <p className="text-3xl font-bold text-[#A05A30]">₹1000✨</p>
                        <p className="text-xs text-gray-600">of trending brands</p>
                    </div>
                    <Image src="/images/gift-card.png" alt="Gift Card" width={100} height={100} />
                </div>

                <button className="w-full bg-[#C07040] text-white py-2 rounded font-medium hover:bg-[#a05a30] transition-colors">
                    Claim gift cards »
                </button>
            </div>

            {/* Payment Offers */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Payment offers:</h3>

                <div className="bg-[#FAF5F0] p-4 rounded-md mb-4 flex items-center justify-between">
                    <div>
                        <p className="text-gray-600 text-sm">Save more on your bookings</p>
                        <p className="text-xl font-bold text-[#5D4037]">upto 15% Off</p>
                        <p className="text-xs text-[#8D6E63] font-bold">on select payment methods</p>
                    </div>
                    <Image src="/images/qr-card.png" alt="Phone" width={100} height={100} />

                </div>

                <button className="w-full bg-[#C07040] text-white py-2 rounded font-medium hover:bg-[#a05a30] transition-colors">
                    Unlock offers »
                </button>
            </div>
        </div>
    );
}
