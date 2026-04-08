"use client";
import { Calendar, ChevronDown } from "lucide-react";

export default function Filters() {
    return (
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 mb-8">
            {/* Top row */}
            <div className="flex justify-between items-center mb-10">
                <button className="bg-[#5D5FEF] text-white px-10 py-3 rounded-xl text-[13px] font-bold tracking-wider shadow-lg hover:bg-[#4b4dbd] transition-all">
                    CLEAR FILTERS
                </button>

                <div className="relative">
                    <select className="appearance-none bg-white border border-gray-100 text-gray-400 text-sm rounded-xl px-6 py-3 pr-12 outline-none w-72 shadow-sm focus:border-[#5D5FEF]">
                        <option>From Beginning</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
            </div>

            {/* Form row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { label: "Search", type: "text", placeholder: "" },
                    { label: "Status", type: "select", options: ["All"] },
                    { label: "From", type: "date", val: "01-01-2024" },
                    { label: "To", type: "date", val: "01-01-2024" }
                ].map((field, idx) => (
                    <div key={idx} className="flex flex-col gap-2">
                        <label className="text-[13px] font-medium text-gray-400 ml-1">{field.label}</label>
                        <div className="relative">
                            {field.type === "select" ? (
                                <>
                                    <select className="w-full border border-gray-100 p-3.5 rounded-xl bg-white outline-none text-gray-400 focus:border-[#5D5FEF]">
                                        {field.options.map(opt => <option key={opt}>{opt}</option>)}
                                    </select>
                                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </>
                            ) : (
                                <>
                                    <input
                                        type="text"
                                        placeholder={field.val || field.placeholder}
                                        className="w-full border border-gray-100 p-3.5 rounded-xl bg-white outline-none focus:border-[#5D5FEF] transition-all text-sm"
                                    />
                                    {field.type === "date" && <Calendar size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" />}
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}