import { CircleAlert, CircleCheck, LucideIcon, Mail } from "lucide-react"
import { ReactElement } from "react"

interface StatsCardProps {
    title: String,
    icon: ReactElement,
    iconBackgroundColor: String,
    value: Number
}

function StatsCard({title, icon, iconBackgroundColor = "transparent", value}: StatsCardProps) {
    return(
        <div className="flex flex-row items-start justify-between gap-4 w-full bg-white-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-10 border border-zinc-800 border-opacity-100 p-4 shadow-zinc-800 shadow-lg/20">
            <div className="flex flex-col items-start justify-center w-full">
                <p className="text-zinc-400">{title}</p>
                <h2>{value.toString()}</h2>
            </div>
            <div className={`border border-zinc-800 p-3 rounded-xl`}>{icon}</div>
        </div>
    )
}

export default function Stats() {
    const stats = [
        {title: "Open", icon: <CircleAlert color="#d32f2f"/>, iconBackgroundColor: "red-100", value: 10},
        {title: "Unread", icon: <Mail color="#FF8200"/>, iconBackgroundColor: "orange-100", value: 20},
        {title: "Resolved", icon: <CircleCheck color="#006D2C"/>, iconBackgroundColor: "green-100", value: 20}
    ]

    return(
        <div className="flex flex-row items-stretch justify-center gap-4">
            {stats.map(stat => (
                <StatsCard key={stat.title} title={stat.title} icon={stat.icon} iconBackgroundColor={stat.iconBackgroundColor} value={stat.value} />
            ))}
        </div>
    )
}
