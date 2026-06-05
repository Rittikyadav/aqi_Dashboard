import GaugeComponent from "react-gauge-component";
import { useTheme } from "../context/ThemeContext";
import { FaWind } from "react-icons/fa";

function AQIGauge() {
    const { darkMode } = useTheme();

    const aqi = 42;

    const getStatus = () => {
        if (aqi <= 50)
            return {
                label: "Good",
                color: "#22c55e",
            };

        if (aqi <= 100)
            return {
                label: "Moderate",
                color: "#f59e0b",
            };

        return {
            label: "Unhealthy",
            color: "#ef4444",
        };
    };

    const status = getStatus();

    return (
        <div className="space-y-4">

            {/* Top */}

            <div className="flex justify-between items-center">

                <div>

                    <div
                        className="text-sm"
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AIR QUALITY INDEX
                    </div>

                    <div
                        className="text-2xl font-bold"
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        {aqi}
                    </div>

                </div>

                <div
                    className="p-3 rounded-xl"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <FaWind
                        size={22}
                        color={status.color}
                    />
                </div>

            </div>

            {/* Gauge */}

            <GaugeComponent
                type="semicircle"
                value={aqi}
                minValue={0}
                maxValue={300}
                labels={{
                    valueLabel: {
                        hide: true,
                    },
                }}
                arc={{
                    width: 0.25,
                    colorArray: [
                        "#22c55e",
                        "#84cc16",
                        "#eab308",
                        "#f97316",
                        "#ef4444",
                    ],
                    subArcs: [
                        { limit: 50 },
                        { limit: 100 },
                        { limit: 150 },
                        { limit: 200 },
                        { limit: 300 },
                    ],
                }}
                pointer={{
                    animate: true,
                    elastic: true,
                }}
            />

            {/* Status */}

            <div
                className="rounded-xl p-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex justify-between">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AQI Status
                    </span>

                    <span
                        className="font-semibold"
                        style={{
                            color: status.color,
                        }}
                    >
                        {status.label}
                    </span>

                </div>

                <div className="flex justify-between mt-2">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        PM2.5 Contribution
                    </span>

                    <span
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        48%
                    </span>

                </div>

                <div className="flex justify-between mt-2">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Health Impact
                    </span>

                    <span
                        style={{
                            color: "#f59e0b",
                        }}
                    >
                        Moderate
                    </span>

                </div>

            </div>

            {/* Trend */}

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
                    AQI Trend
                </div>

                <div
                    className="text-lg font-semibold mt-1"
                    style={{
                        color: "#f59e0b",
                    }}
                >
                    ▲ +8 AQI Last Hour
                </div>

            </div>

        </div>
    );
}

export default AQIGauge;