import MainLayout from "@/components/layout/MainLayout";
import Filters from "@/components/admission/Filters";
import Table from "@/components/admission/Table";

export default function AdmissionPage() {
    return (
        <MainLayout>
            <Filters />
            <Table />
        </MainLayout>
    );
}