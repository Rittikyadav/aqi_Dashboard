function CompliancePanel() {
    const complianceData = [
        {
            parameter: "PM2.5",
            status: "PASS",
            value: "42 µg/m³",
            color: "#22c55e",
        },
        {
            parameter: "PM10",
            status: "PASS",
            value: "88 µg/m³",
            color: "#22c55e",
        },
        {
            parameter: "VOC",
            status: "PASS",
            value: "0.42 ppm",
            color: "#22c55e",
        },
        {
            parameter: "CO₂",
            status: "PASS",
            value: "612 ppm",
            color: "#22c55e",
        },
        {
            parameter: "NO₂",
            status: "WARNING",
            value: "71 ppb",
            color: "#f59e0b",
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
                    Compliance Status
                </h2>

                <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                        background: "#22c55e",
                        color: "#fff",
                    }}
                >
                    96% PASS
                </span>

            </div>

            <div className="space-y-3">

                {complianceData.map((item, index) => (
                    <div
                        key={index}
                        className="rounded-xl p-3"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >

                        <div className="flex justify-between items-center">

                            <div>

                                <div
                                    style={{
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    {item.parameter}
                                </div>

                                <div
                                    className="text-sm"
                                    style={{
                                        color: "var(--text-secondary)",
                                    }}
                                >
                                    {item.value}
                                </div>

                            </div>

                            <span
                                className="px-2 py-1 rounded text-xs font-semibold"
                                style={{
                                    background: item.color,
                                    color: "#fff",
                                }}
                            >
                                {item.status}
                            </span>

                        </div>

                    </div>
                ))}

            </div>

            <div className="mt-5">

                <div className="flex justify-between mb-2">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Environmental Compliance Score
                    </span>

                    <span
                        style={{
                            color: "var(--accent)",
                        }}
                    >
                        96 / 100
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
                            width: "96%",
                            background: "#22c55e",
                        }}
                    />
                </div>

            </div>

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
                    Compliance Summary
                </div>

                <div
                    className="font-medium"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    All major parameters remain within acceptable environmental limits.
                </div>

            </div>

        </div>
    );
}

export default CompliancePanel;