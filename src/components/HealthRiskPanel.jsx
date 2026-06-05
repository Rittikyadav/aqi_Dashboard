function HealthRiskPanel() {
    const risks = [
        {
            group: "Adults",
            risk: "Low",
            color: "#22c55e",
        },
        {
            group: "Children",
            risk: "Moderate",
            color: "#f59e0b",
        },
        {
            group: "Elderly",
            risk: "Moderate",
            color: "#f59e0b",
        },
        {
            group: "Asthma Patients",
            risk: "High",
            color: "#ef4444",
        },
    ];

    return (
        <div className="card p-5 h-full">

            <div className="flex justify-between items-center mb-4">

                <h2
                    className="text-xl font-semibold"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    Health Risk Assessment
                </h2>

                <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                        background: "#f59e0b",
                        color: "#fff",
                    }}
                >
                    Moderate
                </span>

            </div>

            <div className="space-y-3">

                {risks.map((item, index) => (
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
                                    color: "var(--text-primary)",
                                }}
                            >
                                {item.group}
                            </span>

                            <span
                                className="px-2 py-1 rounded text-xs font-semibold"
                                style={{
                                    background: item.color,
                                    color: "#fff",
                                }}
                            >
                                {item.risk}
                            </span>

                        </div>

                    </div>
                ))}

            </div>

            {/* Outdoor Recommendation */}

            <div
                className="rounded-xl p-4 mt-4"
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
                    Outdoor Activity
                </div>

                <div
                    className="font-semibold"
                    style={{
                        color: "#22c55e",
                    }}
                >
                    Recommended
                </div>

            </div>

            {/* Safe Exposure */}

            <div
                className="rounded-xl p-4 mt-3"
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
                    Safe Exposure Time
                </div>

                <div
                    className="font-semibold"
                    style={{
                        color: "var(--accent)",
                    }}
                >
                    3 Hours 20 Minutes
                </div>

            </div>

            {/* Health Score */}

            <div className="mt-5">

                <div className="flex justify-between mb-2">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Health Index
                    </span>

                    <span
                        style={{
                            color: "var(--accent)",
                        }}
                    >
                        82 / 100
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
                            width: "82%",
                            background: "var(--accent)",
                        }}
                    />
                </div>

            </div>

        </div>
    );
}

export default HealthRiskPanel;