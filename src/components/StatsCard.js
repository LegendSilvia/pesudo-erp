export default function StatsCard({ title, value, icon, trend, trendColor }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between h-40">
            <div className="flex justify-between items-start">
                <div className="text-sm text-gray-500 font-medium">
                    {title}
                </div>
                <div className="text-gray-400">
                    {icon}
                </div>
            </div>
            <div className="flex items-end justify-between">
                <div className="text-3xl font-bold text-gray-800">
                    {value}
                </div>
                {trend && (
                    <div className={`flex items-center text-sm font-semibold ${trendColor}`}>
                        <span className="mr-1">{trend.icon}</span>
                        {trend.value}
                    </div>
                )}
            </div>
        </div>
    )
}