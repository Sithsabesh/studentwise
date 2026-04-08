"use client";
import { useState } from "react";
import {
    LayoutDashboard,
    Grid2X2,
    ClipboardList,
    GraduationCap,
    Library,
    ChevronDown,
    SlidersHorizontal,
    AlignLeft,
    Layout
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
    const pathname = usePathname();

    // Logic to keep the correct section open based on the current URL
    const [expanded, setExpanded] = useState(
        pathname.includes("attendance") ? "attendance" : "front-office"
    );

    const menuItems = [
        {
            name: "Dashboard",
            icon: <LayoutDashboard size={22} strokeWidth={1.5} />,
            path: "/dashboard"
        },
        {
            name: "Front Office",
            id: "front-office",
            icon: <Grid2X2 size={22} strokeWidth={1.5} />,
            path: "/dashboard/admission-list",
            subItems: ["Admission List", "Admission Enquiry", "Teacher List", "Librarian List", "Van Driver List"]
        },
        {
            name: "Attendance",
            id: "attendance",
            icon: <ClipboardList size={22} strokeWidth={1.5} />,
            path: "/dashboard/attendance",
            subItems: ["Students", "Employees", "Leave Request"]
        },
        {
            name: "Class",
            icon: <AlignLeft size={22} strokeWidth={1.5} />,
            path: "/dashboard/class"
        },
        {
            name: "Library Details",
            icon: <Layout size={22} strokeWidth={1.5} />,
            path: "/dashboard/library"
        },
        {
            name: "Student",
            icon: <GraduationCap size={22} strokeWidth={1.5} />,
            path: "/dashboard/student-profile"
        },
    ];

    return (
        <div className="hidden md:flex flex-col w-64 min-h-screen bg-[#5D5FEF] text-white">
            {/* Logo Section */}
            <div className="p-6 pt-8 pb-10 flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <div className="w-5 h-5 bg-[#5D5FEF] rounded-full" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Your Logo</h2>
            </div>

            {/* Horizontal Divider */}
            <div className="border-t border-white/20 mx-0 mb-6" />

            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => (
                    <div key={item.name}>
                        {item.subItems ? (
                            <Link href={item.path}>
                                <button
                                    onClick={() => setExpanded(expanded === item.id ? "" : item.id)}
                                    className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors group"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="opacity-90">{item.icon}</span>
                                        <span className="text-[15px] font-medium tracking-wide">{item.name}</span>
                                    </div>
                                    <ChevronDown
                                        size={18}
                                        className={`transition-transform opacity-80 ${expanded === item.id ? "rotate-180" : ""}`}
                                    />
                                </button>
                            </Link>
                        ) : (
                            <Link href={item.path}>
                                <div className={`flex items-center gap-4 px-6 py-4 hover:bg-white/5 cursor-pointer transition-colors ${pathname === item.path ? "bg-white/10" : ""}`}>
                                    <span className="opacity-90">{item.icon}</span>
                                    <span className="text-[15px] font-medium tracking-wide">{item.name}</span>
                                </div>
                            </Link>
                        )}

                        {/* Sub-menu mapping */}
                        {item.subItems && expanded === item.id && (
                            <div className="flex flex-col">
                                {item.subItems.map((sub) => {
                                    const isActive =
                                        (item.id === "front-office" && sub === "Admission List" && pathname.includes("admission-list")) ||
                                        (item.id === "attendance" && sub === "Students" && pathname.includes("attendance"));

                                    return (
                                        <Link key={sub} href={item.path}>
                                            <div className={`flex items-center gap-4 py-4 pl-14 pr-4 cursor-pointer relative transition-all ${isActive
                                                    ? "bg-white text-[#5D5FEF]"
                                                    : "text-white/90 hover:text-white"
                                                }`}>
                                                {/* Blue indicator bar on the far left for active state */}
                                                {isActive && (
                                                    <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#5D5FEF]" />
                                                )}

                                                <SlidersHorizontal size={18} className={isActive ? "text-[#5D5FEF]" : "opacity-70"} />
                                                <span className={`text-[15px] ${isActive ? "font-bold" : "font-medium"}`}>{sub}</span>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            {/* Bottom Profile Section */}
            <div className="mt-auto border-t border-white/20 pt-6 pb-8 px-6">
                <div className="flex items-center justify-between cursor-pointer group">
                    <div className="flex items-center gap-3">
                        <img src="https://i.pravatar.cc/100?u=sandy" className="w-12 h-12 rounded-full border-2 border-white/20 object-cover" alt="user" />
                        <div className="text-left">
                            <p className="text-[15px] font-bold tracking-tight">Sandy Selva</p>
                            <p className="text-[11px] text-white/60 font-medium">Sandy@gmail.com</p>
                        </div>
                    </div>
                    <ChevronDown size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
            </div>
        </div>
    );
}