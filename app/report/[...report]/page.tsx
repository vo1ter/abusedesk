export default function ReportPage({ params }: { params: { report: string[] } }) {
    console.log(params.report);
    return (
        <div>
            <h1>Report</h1>
        </div>
    );
}