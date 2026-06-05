function ForecastEngine() {
    const forecasts = [
        {
            label: "Current AQI",
            value: 128,
            color: "#06b6d4",
        },
        {
            label: "1 Hour",
            value: 136,
            color: "#22c55e",
        },
        {
            label: "6 Hours",
            value: 151,
            color: "#f59e0b",
        },
        {
            label: "24 Hours",
            value: 168,
            color: "#ef4444",
        },
    ];

    return (
        <div className="card p-5">

            <div className="flex justify-between items-center mb-4">

                <h2
                    className="text-xl font-semibold"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    Forecast Engine
                </h2>

                <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                        background: "var(--accent)",
                        color: "#fff",
                    }}
                >
                    AI Active
                </span>

            </div>

            {/* Forecast Values */}

            <div className="space-y-3">

                {forecasts.map((item, index) => (
                    <div
                        key={index}
                        className="rounded-xl p-3"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >

                        <div className="flex justify-between items-center">

                            <span
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                {item.label}
                            </span>

                            <span
                                className="font-semibold"
                                style={{
                                    color: item.color,
                                }}
                            >
                                {item.value}
                            </span>

                        </div>

                    </div>
                ))}

            </div>

            {/* Trend Direction */}

            <div
                className="rounded-xl p-4 mt-5"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div
                    className="text-sm mb-1"
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    Forecast Trend
                </div>

                <div
                    className="font-semibold"
                    style={{
                        color: "#f59e0b",
                    }}
                >
                    ↑ Gradual Increase Expected
                </div>

            </div>

            {/* Confidence */}

            <div className="mt-5">

                <div className="flex justify-between mb-2">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AI Forecast Confidence
                    </span>

                    <span
                        style={{
                            color: "var(--accent)",
                        }}
                    >
                        91%
                    </span>

                </div>

                <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div
                        className="h-full rounded-full"
                        style={{
                            width: "91%",
                            background: "var(--accent)",
                        }}
                    />
                </div>

            </div>

            {/* Recommendation */}

            <div
                className="rounded-xl p-4 mt-5"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div
                    className="text-sm mb-1"
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    AI Recommendation
                </div>

                <div
                    className="font-medium"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    Monitor PM2.5 levels closely during the next 6 hours and prepare mitigation measures if trends continue.
                </div>

            </div>

        </div>
    );
}

export default ForecastEngine;