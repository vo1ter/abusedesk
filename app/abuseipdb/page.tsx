"use client"

import { useQuery } from "@tanstack/react-query";
import ReportsTable from "../components/global/reportsTable";

export default function AbuseIPDBPage() {
    const { data, isLoading, error } = useQuery({
        queryKey: ["abuseipdb_reports"],
        queryFn: async () => {
            const res = await fetch("/api/providers/abuseipdb", { method: "GET" });
            const reports: Report[] = (await res.json()).result.data.reportedAddress.map((report: any) => ({
                subject: report.ipAddress,
                from: "AbuseIPDB",
                date: report.mostRecentReport,
                status: "",
            }));

            return reports;
        },
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 60,
    })

    return(
        <div>
            <ReportsTable data={data} isLoading={isLoading} error={error} />
        </div>
    )
}