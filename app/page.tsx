"use client";

import ReportsTable from "./components/global/reportsTable";
import Stats from "./components/index/stats";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
    const { data: reports, isLoading, error } = useQuery({
        queryKey: ["reports"],
        queryFn: async () => {
            const res = await fetch("/api/providers/email", { method: "GET" });
            const reports = (await res.json()).messages;
            return reports;
        },
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 5,
    })
    
    return (
        <div className="flex flex-col justify-center gap-4 w-full max-w-full">
            <Stats />
            <ReportsTable data={reports} isLoading={isLoading} error={error} />
        </div>
    );
}
