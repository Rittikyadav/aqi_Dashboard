function AIAnalystPanel() {
    const insights = [
        {
            title: "✓ AQI Stable",
            color: "text-green-500",
            description:
                "No abnormal environmental activity detected.",
        },
        {
            title: "⚠ VOC Trending Up",
            color: "text-yellow-500",
            description:
                "Increase detected during the last 30 minutes.",
        },
        {
            title: "⚠ PM2.5 Forecast Rise",
            color: "text-red-500",
            description:
                "Predicted AQI increase within next 2 hours.",
        },
    ];

    return (
        <div className="space-y-4">

            {insights.map((item, index) => (
                <div
                    key={index}
                    className="rounded-lg p-4"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div className={`${item.color} font-medium`}>
                        {item.title}
                    </div>

                    <div
                        className="text-sm mt-1"
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        {item.description}
                    </div>

                </div>
            ))}

            <div
                className="rounded-lg p-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >
                <div
                    className="font-medium"
                    style={{
                        color: "var(--accent)",
                    }}
                >
                    AI Recommendation
                </div>

                <div
                    className="text-sm mt-1"
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    Increase dust suppression activity near material handling area.
                </div>

            </div>

        </div>
    );
}

export default AIAnalystPanel;