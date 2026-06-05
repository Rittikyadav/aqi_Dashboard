import {
    FaExclamationTriangle,
    FaChartLine,
    FaRobot,
    FaBell,
    FaWind,
} from "react-icons/fa";

function EnvironmentalTimeline() {
    const events = [
        {
            icon: <FaWind />,
            color: "#06b6d4",
            time: "14:12",
            title: "PM2.5 Spike Detected",
        },
        {
            icon: <FaChartLine />,
            color: "#f59e0b",
            time: "14:18",
            title: "AQI Trend Increased",
        },
        {
            icon: <FaRobot />,
            color: "#8b5cf6",
            time: "14:24",
            title: "AI Forecast Triggered",
        },
        {
            icon: <FaBell />,
            color: "#ef4444",
            time: "14:26",
            title: "Environmental Alarm Generated",
        },
    ];

    return (
        <div className="card p-5">

            <h2
                className="text-xl font-semibold mb-5"
                style={{
                    color: "var(--text-primary)",
                }}
            >
                Environmental Event Timeline
            </h2>

            <div className="space-y-4">

                {events.map((event, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-4"
                    >

                        <div
                            className="p-3 rounded-xl"
                            style={{
                                background: event.color,
                                color: "#fff",
                            }}
                        >
                            {event.icon}
                        </div>

                        <div>

                            <div
                                style={{
                                    color: "var(--text-primary)",
                                }}
                            >
                                {event.title}
                            </div>

                            <div
                                className="text-sm"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                {event.time}
                            </div>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default EnvironmentalTimeline;