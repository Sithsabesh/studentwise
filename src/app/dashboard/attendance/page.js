"use client";
import MainLayout from "@/components/layout/MainLayout";
import AttendanceFilters from "@/components/attendance/AttendanceFilters";
import AttendanceTableTabs from "@/components/attendance/AttendanceTableTabs";

export default function AttendancePage() {
    return (
        <MainLayout>
            <AttendanceFilters />
            <AttendanceTableTabs />
        </MainLayout>
    );
}