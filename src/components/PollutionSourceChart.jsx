import {
    RadialBarChart,
    RadialBar,
    ResponsiveContainer,
} from "recharts";

const data = [
    {
        name: "PM2.5",
        value: 48,
        fill: "#ef4444",
    },
    {
        name: "PM10",
        value: 22,
        fill: "#f59e0b",
    },
    {
        name: "VOC",
        value: 16,
        fill: "#06b6d4",
    },
    {
        name: "NO₂",
        value: 9,
        fill: "#8b5cf6",
    },
];

function PollutionSourceChart() {
    return (
        <div className="space-y-4">

            {/* Radial */}

            <div className="h-[250px]">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <RadialBarChart
                        cx="50%"
                        cy="50%"
                        innerRadius="20%"
                        outerRadius="90%"
                        barSize={12}
                        data={data}
                    >

                        <RadialBar
                            minAngle={15}
                            background
                            clockWise
                            dataKey="value"
                        />

                    </RadialBarChart>

                </ResponsiveContainer>

            </div>

            {/* Source List */}

            <div className="space-y-3">

                {data.map((item) => (
                    <div key={item.name}>

                        <div className="flex justify-between mb-1">

                            <span
                                style={{
                                    color: "var(--text-primary)",
                                }}
                            >
                                {item.name}
                            </span>

                            <span
                                style={{
                                    color: item.fill,
                                }}
                            >
                                {item.value}%
                            </span>

                        </div>

                        <div
                            className="h-2 rounded-full overflow-hidden"
                            style={{
                                background: "var(--bg-tertiary)",
                            }}
                        >
                            <div
                                className="h-full"
                                style={{
                                    width: `${item.value}%`,
                                    background: item.fill,
                                }}
                            />
                        </div>

                    </div>
                ))}

            </div>

            {/* AI Insight */}

            <div
                className="rounded-xl p-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div
                    className="text-sm"
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    AI Insight
                </div>

                <div
                    className="mt-1 font-medium"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    PM2.5 contributes nearly half of the current AQI load and remains the dominant pollutant.
                </div>

            </div>

        </div>
    );
}

export default PollutionSourceChart;