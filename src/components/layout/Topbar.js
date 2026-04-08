"use client";
import { Search, Bell, ChevronDown, Plus } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Topbar() {
    const pathname = usePathname();

    // Logic to determine Title and Button visibility based on URL
    const isAdmission = pathname.includes("admission-list");
    const isAttendance = pathname.includes("attendance");

    const getTitle = () => {
        if (isAdmission) return "Admission List";
        if (isAttendance) return "Students Wise";
        return "Dashboard";
    };

    return (
        <div className="flex items-center justify-between bg-white px-8 h-20 sticky top-0 z-50">
            {/* 1. Dynamic Title */}
            <h1 className="text-2xl font-bold text-gray-900 min-w-[200px]">
                {getTitle()}
            </h1>

            {/* 2. Centered Search Bar */}
            <div className="relative w-full max-w-md mx-4">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5D5FEF]" size={18} />
                <input
                    type="text"
                    placeholder="Search anything here..."
                    className="w-full bg-[#F3F4F9] border-none rounded-2xl pl-12 pr-4 py-2.5 text-[13px] text-gray-500 outline-none placeholder:text-blue-400/60"
                />
            </div>

            {/* 3. Right Actions */}
            <div className="flex items-center gap-4">
                {/* Only show button on Admission page per your images */}
                {isAdmission && (
                    <button className="flex items-center gap-2 bg-[#5D5FEF] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:shadow-indigo-200 transition-all whitespace-nowrap">
                        <Plus size={18} /> Add New Student
                    </button>
                )}

                <div className="relative p-2.5 bg-[#F3F4F9] rounded-2xl cursor-pointer">
                    <Bell className="text-gray-400" size={20} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#5D5FEF] rounded-full border-2 border-white"></span>
                </div>

                <div className="flex items-center gap-2 pl-2 cursor-pointer group">
                    <img
                        src="https://i.pravatar.cc/100?u=manager"
                        className="w-11 h-11 rounded-full border border-gray-100 object-cover"
                        alt="profile"
                    />
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
            </div>
        </div>
    );
}