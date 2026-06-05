import {
    FaDatabase,
    FaBrain,
    FaBroadcastTower,
    FaMicrochip,
} from "react-icons/fa";

function StatusCard({
    icon,
    title,
    value,
    subtitle,
    color,
    gradient,
}) {
    return (
        <div
            className="
      relative
      overflow-hidden
      rounded-2xl
      p-3
      transition-all
      duration-300
      hover:-translate-y-1
      "
            style={{
                background: gradient,
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: `0 4px 12px ${color}10`,
            }}
        >
            {/* Soft Glow */}

            <div
                className="
        absolute
        -top-4
        -right-4
        w-12
        h-12
        rounded-full
        blur-2xl
        "
                style={{
                    background: color,
                    opacity: 0.12,
                }}
            />

            <div className="relative z-10">

                <div className="flex justify-between items-start">

                    <div className="flex-1">

                        <div
                            className="
              text-[10px]
              uppercase
              tracking-[0.15em]
              font-semibold
              "
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            {title}
                        </div>

                        <div
                            className="
              text-2xl
              font-black
              mt-1
              "
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            {value}
                        </div>

                        <div
                            className="text-[11px] mt-1"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            {subtitle}
                        </div>

                    </div>

                    {/* Icon */}

                    <div
                        className="
            w-10
            h-10
            rounded-xl
            flex
            items-center
            justify-center
            text-sm
            "
                        style={{
                            background: `${color}12`,
                            color,
                        }}
                    >
                        {icon}
                    </div>

                </div>

                {/* Progress */}

                <div className="mt-3">

                    <div
                        className="
            w-full
            h-1
            rounded-full
            overflow-hidden
            "
                        style={{
                            background: "rgba(255,255,255,0.05)",
                        }}
                    >
                        <div
                            className="
              h-full
              rounded-full
              "
                            style={{
                                width:
                                    typeof value === "string" &&
                                        value.includes("/")
                                        ? "100%"
                                        : value,
                                background: color,
                            }}
                        />
                    </div>

                </div>

                {/* Status */}

                <div className="flex items-center gap-2 mt-2">

                    <div
                        className="
            w-2
            h-2
            rounded-full
            animate-pulse
            "
                        style={{
                            background: color,
                        }}
                    />

                    <span
                        className="
            text-xs
            font-medium
            "
                        style={{
                            color,
                        }}
                    >
                        Operational
                    </span>

                </div>

            </div>

        </div>
    );
}

function SystemStatus() {
    return (
        <div className="grid grid-cols-4 gap-3 mb-5">

            <StatusCard
                icon={<FaBroadcastTower />}
                title="MQTT Broker"
                value="99.8%"
                subtitle="Uptime • 7 Days"
                color="#38bdf8"
                gradient="
          linear-gradient(
            135deg,
            rgba(56,189,248,0.06),
            rgba(56,189,248,0.01)
          )
        "
            />

            <StatusCard
                icon={<FaDatabase />}
                title="Database"
                value="100%"
                subtitle="Sync • 2s Ago"
                color="#94a3b8"
                gradient="
          linear-gradient(
            135deg,
            rgba(148,163,184,0.06),
            rgba(148,163,184,0.01)
          )
        "
            />

            <StatusCard
                icon={<FaBrain />}
                title="AI Engine"
                value="98.7%"
                subtitle="3 Models Active"
                color="#fbbf24"
                gradient="
          linear-gradient(
            135deg,
            rgba(251,191,36,0.06),
            rgba(251,191,36,0.01)
          )
        "
            />

            <StatusCard
                icon={<FaMicrochip />}
                title="Sensor Network"
                value="8/8"
                subtitle="Devices Online"
                color="#818cf8"
                gradient="
          linear-gradient(
            135deg,
            rgba(129,140,248,0.06),
            rgba(129,140,248,0.01)
          )
        "
            />

        </div>
    );
}

export default SystemStatus;