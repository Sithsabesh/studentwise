"use client";
import { MoreHorizontal, ChevronLeft, ChevronRight, Download } from "lucide-react";

const data = [
    { name: "Sandy Selva", roll: "STU-1001", class: "Class-10", section: "A", admission: "ADM-NO1845", gender: "Male", mobile: "9944076993", date: "12 SEP 2025", country: "India", city: "Trichy", state: "Tamilnadu" },
    { name: "Kamal", roll: "STU-1002", class: "Class-8", section: "C", admission: "ADM-NO1846", gender: "Male", mobile: "9944076993", date: "12 SEP 2025", country: "India", city: "Trichy", state: "Tamilnadu" },
    { name: "Sakthi", roll: "STU-1003", class: "Class-12", section: "D", admission: "ADM-NO1847", gender: "Male", mobile: "9944076993", date: "12 SEP 2025", country: "India", city: "Trichy", state: "Tamilnadu" },
    { name: "John Milton", roll: "STU-1004", class: "Class-11", section: "B", admission: "ADM-NO1848", gender: "Male", mobile: "9944076993", date: "12 SEP 2025", country: "India", city: "Trichy", state: "Tamilnadu" },
];

export default function Table() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex justify-between items-center p-5">
                <h3 className="text-lg font-bold text-gray-800">Admission List</h3>
                <button className="flex items-center gap-2 bg-[#5D5FEF] text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-[#4b4dbd] transition-colors">
                    Export
                </button>
            </div>

            <div className="px-5 mb-4 flex items-center gap-2 text-xs text-[#5D5FEF] font-semibold">
                <select className="border border-indigo-200 rounded px-2 py-1 outline-none">
                    <option>10</option>
                </select>
                <span className="text-gray-400">entries Per Page</span>
            </div>

            <div className="overflow-x-auto px-5">
                <table className="w-full text-[13px] border-separate border-spacing-y-0">
                    <thead className="bg-[#F8F9FD] text-[#5D5FEF] font-bold">
                        <tr>
                            {["Profile", "Student", "Roll No", "Class", "Class Section", "Admission Number", "Gender", "Mobile Number", "Created Date", "Country", "City", "State", "Actions"].map((head) => (
                                <th key={head} className="p-4 text-left first:rounded-l-lg last:rounded-r-lg">{head}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="text-gray-600">
                        {data.map((item, i) => (
                            <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                <td className="p-4"><div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-gray-400">👤</div></td>
                                <td className="p-4 font-semibold text-gray-700">{item.name}</td>
                                <td className="p-4">{item.roll}</td>
                                <td className="p-4">{item.class}</td>
                                <td className="p-4 text-center">{item.section}</td>
                                <td className="p-4">{item.admission}</td>
                                <td className="p-4">{item.gender}</td>
                                <td className="p-4">{item.mobile}</td>
                                <td className="p-4 whitespace-nowrap">{item.date}</td>
                                <td className="p-4">{item.country}</td>
                                <td className="p-4">{item.city}</td>
                                <td className="p-4">{item.state}</td>
                                <td className="p-4"><MoreHorizontal size={18} className="cursor-pointer text-gray-400" /></td>
                            </tr>
                        ))}
                        {/* Empty placeholder rows to match image height */}
                        {[...Array(6)].map((_, i) => (
                            <tr key={`empty-${i}`} className="border-b border-gray-50 h-[52px]">
                                <td colSpan={12} className="p-4 text-center text-gray-300">...</td>
                                <td className="p-4"><MoreHorizontal size={18} className="text-gray-300" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-6 flex justify-between items-center">
                <p className="text-xs font-bold text-[#5D5FEF]">Showing 1 to 10 of 20 entries</p>
                <div className="flex items-center gap-2">
                    <button className="p-1 border border-indigo-200 rounded-full text-[#5D5FEF] hover:bg-indigo-50"><ChevronLeft size={16} /></button>
                    <button className="w-8 h-8 bg-[#5D5FEF] text-white rounded-full text-xs font-bold">1</button>
                    <button className="w-8 h-8 text-[#5D5FEF] hover:bg-indigo-50 rounded-full text-xs font-bold">2</button>
                    <button className="p-1 border border-indigo-200 rounded-full text-[#5D5FEF] hover:bg-indigo-50"><ChevronRight size={16} /></button>
                </div>
            </div>
        </div>
    );
}