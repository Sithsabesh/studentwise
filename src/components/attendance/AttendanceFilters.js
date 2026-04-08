"use client";
import { ChevronDown } from "lucide-react";

export default function AttendanceFilters() {
    return (
        <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-gray-100 p-8 mb-8">
            <div className="flex justify-between items-start mb-6">
                <button className="bg-[#5D5FEF] text-white px-8 py-2.5 rounded-xl text-[13px] font-bold tracking-wide shadow-md hover:bg-[#4b4dbd] transition-all">
                    CLEAR FILTERS
                </button>
                <div className="w-1/2">
                    <label className="text-[13px] font-semibold text-gray-300 block mb-2 ml-1">Search</label>
                    <input
                        type="text"
                        className="w-full border border-gray-100 p-3 rounded-xl bg-white outline-none focus:border-[#5D5FEF] transition-all"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
                {["Class", "Sec"].map((label) => (
                    <div key={label} className="flex flex-col gap-2">
                        <label className="text-[13px] font-semibold text-gray-300 ml-1">{label}</label>
                        <div className="relative">
                            <select className="w-full appearance-none border border-gray-100 p-3 rounded-xl bg-white outline-none text-gray-400 focus:border-[#5D5FEF]">
                                <option>All</option>
                            </select>
                            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}