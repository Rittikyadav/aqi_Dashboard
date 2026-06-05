import { motion } from "framer-motion";

import {
    FaWind,
    FaCloud,
    FaTemperatureHigh,
    FaTint,
    FaSmog,
    FaLeaf,
} from "react-icons/fa";

function MetricCard({
    title,
    value,
    unit,
}) {
    const sensorConfig = {
        AQI: {
            icon: <FaLeaf size={22} />,
            color: "#22c55e",
            status: "GOOD",
        },

        PM1: {
            icon: <FaLeaf size={22} />,
            color: "#22c55e",
            status: "NORMAL",
        },

        "PM2.5": {
            icon: <FaSmog size={22} />,
            color: "#06b6d4",
            status: "NORMAL",
        },

        PM10: {
            icon: <FaWind size={22} />,
            color: "#3b82f6",
            status: "NORMAL",
        },

        CO2: {
            icon: <FaCloud size={22} />,
            color: "#8b5cf6",
            status: "NORMAL",
        },

        VOC: {
            icon: <FaCloud size={22} />,
            color: "#f97316",
            status: "GOOD",
        },

        NH3: {
            icon: <FaCloud size={22} />,
            color: "#eab308",
            status: "GOOD",
        },

        NO2: {
            icon: <FaCloud size={22} />,
            color: "#ef4444",
            status: "GOOD",
        },

        Temperature: {
            icon: <FaTemperatureHigh size={22} />,
            color: "#fb923c",
            status: "NORMAL",
        },

        Humidity: {
            icon: <FaTint size={22} />,
            color: "#38bdf8",
            status: "NORMAL",
        },

        Oxygen: {
            icon: <FaLeaf size={22} />,
            color: "#10b981",
            status: "EXCELLENT",
        },

        CO: {
            icon: <FaCloud size={22} />,
            color: "#ec4899",
            status: "GOOD",
        },

        Pressure: {
            icon: <FaWind size={22} />,
            color: "#6366f1",
            status: "NORMAL",
        },

        Gas: {
            icon: <FaCloud size={22} />,
            color: "#a855f7",
            status: "NORMAL",
        },
    };

    const config = sensorConfig[title] || {
        icon: <FaWind size={22} />,
        color: "#06b6d4",
        status: "NORMAL",
    };

    const trend = Math.floor(Math.random() * 10) + 1;
    const positive = Math.random() > 0.4;

    return (
        <motion.div
            whileHover={{
                y: -8,
                scale: 1.03,
            }}
            transition={{
                duration: 0.25,
            }}
            className="
      card
      p-5
      relative
      overflow-hidden
      "
            style={{
                boxShadow: `0 0 25px ${config.color}30`,
            }}
        >
            {/* Glow */}

            <div
                className="
        absolute
        -top-10
        -right-10
        w-40
        h-40
        rounded-full
        blur-3xl
        animate-pulse
        "
                style={{
                    background: config.color,
                    opacity: 0.18,
                }}
            />

            {/* Header */}

            <div className="flex justify-between items-center relative z-10">

                <div
                    className="
          w-14
          h-14
          rounded-2xl
          flex
          items-center
          justify-center
          "
                    style={{
                        background: `${config.color}20`,
                        color: config.color,
                    }}
                >
                    {config.icon}
                </div>

                <div
                    className="
          px-3
          py-1
          rounded-xl
          text-xs
          font-bold
          "
                    style={{
                        background: positive
                            ? "#22c55e20"
                            : "#ef444420",
                        color: positive
                            ? "#22c55e"
                            : "#ef4444",
                    }}
                >
                    {positive ? "▲" : "▼"} {trend}%
                </div>

            </div>

            {/* Value */}

            <div className="mt-5 relative z-10">

                <div
                    className="text-sm"
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    {title}
                </div>

                <div
                    className="
          text-5xl
          font-black
          mt-2
          "
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    {value}
                </div>

                <div
                    className="text-sm mt-1 font-medium"
                    style={{
                        color: config.color,
                    }}
                >
                    {unit}
                </div>

                <div
                    className="
          inline-flex
          items-center
          gap-2
          mt-3
          px-3
          py-1
          rounded-full
          text-xs
          font-bold
          "
                    style={{
                        background: `${config.color}15`,
                        color: config.color,
                    }}
                >
                    <span
                        className="
            w-2
            h-2
            rounded-full
            animate-pulse
            "
                        style={{
                            background: config.color,
                        }}
                    />

                    {config.status}
                </div>

            </div>

            {/* Sparkline */}

            <div className="mt-5 relative z-10">

                <svg
                    viewBox="0 0 100 30"
                    className="w-full h-10"
                >
                    <polyline
                        fill="none"
                        stroke={config.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        points="
              0,25
              15,18
              30,20
              45,10
              60,14
              75,8
              100,12
            "
                    />
                </svg>

            </div>

            {/* Footer */}

            <div
                className="
        flex
        justify-between
        mt-3
        text-xs
        relative
        z-10
        "
                style={{
                    color: "var(--text-secondary)",
                }}
            >
                <span>● LIVE</span>
                <span>Updated 2s ago</span>
            </div>

        </motion.div>
    );
}

export default MetricCard;