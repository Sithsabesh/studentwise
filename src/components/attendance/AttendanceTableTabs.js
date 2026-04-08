"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Download, ChevronDown } from "lucide-react";

const studentData = [
    { id: "ADM-NO1845", name: "Sandy", class: "10", sec: "A" },
    { id: "ADM-NO1846", name: "Kamal", class: "8", sec: "D" },
    { id: "ADM-NO1847", name: "Hari", class: "12", sec: "B" },
    { id: "ADM-NO1848", name: "Vichu", class: "5", sec: "C" },
    { id: "ADM-NO1849", name: "John", class: "9", sec: "A" },
    { id: "ADM-NO1848", name: "Vichu", class: "5", sec: "C" },
    { id: "ADM-NO1846", name: "Kamal", class: "8", sec: "D" },
    { id: "ADM-NO1849", name: "John", class: "9", sec: "A" },
    { id: "ADM-NO1845", name: "Sandy", class: "10", sec: "A" },
    { id: "ADM-NO1847", name: "Hari", class: "12", sec: "B" },
];

export default function AttendanceTableTabs() {
    const [activeTab, setActiveTab] = useState("Students Wise");

    return (
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden pb-8">
            {/* Tab Navigation */}
            <div className="flex gap-12 px-10 pt-10 border-b border-gray-50">
                {["Students Wise", "Class Wise", "Date Wise", "Subject Wise"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-4 text-[17px] font-bold transition-all relative ${activeTab === tab ? "text-[#5D5FEF]" : "text-gray-400"
                            }`}
                    >
                        {tab}
                        {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#5D5FEF]" />}
                    </button>
                ))}
            </div>

            <div className="p-8">
                {/* Table Controls */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2 text-[13px] font-semibold">
                        <div className="relative">
                            <select className="appearance-none border border-indigo-100 rounded-lg px-3 py-1 pr-8 text-[#5D5FEF] bg-indigo-50/30 outline-none">
                                <option>10</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5D5FEF]" />
                        </div>
                        <span className="text-gray-400 font-medium whitespace-nowrap">entries Per Page</span>
                    </div>
                    <button className="bg-[#5D5FEF] text-white px-7 py-2.5 rounded-xl text-[11px] font-black tracking-widest flex items-center gap-2 shadow-lg">
                        <Download size={14} strokeWidth={3} /> EXPORT
                    </button>
                </div>

                {/* The Table */}
                <table className="w-full text-[13px]">
                    <thead className="bg-[#F8F9FD] text-[#5D5FEF]">
                        <tr>
                            <th className="p-4 font-bold text-left rounded-l-xl">Admission Number</th>
                            <th className="p-4 font-bold text-center">Student Name</th>
                            <th className="p-4 font-bold text-center">Class Name</th>
                            <th className="p-4 font-bold text-right rounded-r-xl">Sec</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-500">
                        {studentData.map((s, i) => (
                            <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/40">
                                <td className="p-4 text-left">{s.id}</td>
                                <td className="p-4 text-center">{s.name}</td>
                                <td className="p-4 text-center">{s.class}</td>
                                <td className="p-4 text-right">{s.sec}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                <div className="mt-10 flex justify-between items-center px-4">
                    <p className="text-[13px] font-bold text-[#5D5FEF]">Showing 1 to 10 of 20 entries</p>
                    <div className="flex items-center gap-2">
                        <button className="p-1.5 border border-indigo-100 rounded-full text-[#5D5FEF] hover:bg-indigo-50"><ChevronLeft size={18} /></button>
                        <button className="w-9 h-9 bg-[#5D5FEF] text-white rounded-full text-[13px] font-bold shadow-lg shadow-indigo-200">1</button>
                        <button className="w-9 h-9 text-[#5D5FEF] hover:bg-indigo-50 rounded-full text-[13px] font-bold">2</button>
                        <button className="p-1.5 border border-indigo-100 rounded-full text-[#5D5FEF] hover:bg-indigo-50"><ChevronRight size={18} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
}