import { motion } from "framer-motion";

function LiveStatusBar() {
    const statusItems = [
        {
            label: "MQTT Connected",
            color: "#22c55e",
            bg: "rgba(34,197,94,0.12)",
        },

        {
            label: "Database Online",
            color: "#06b6d4",
            bg: "rgba(6,182,212,0.12)",
        },

        {
            label: "AI Engine Running",
            color: "#8b5cf6",
            bg: "rgba(139,92,246,0.12)",
        },

        {
            label: "14 Sensors Active",
            color: "#f59e0b",
            bg: "rgba(245,158,11,0.12)",
        },
    ];

    return (
        <div className="grid grid-cols-4 gap-4 mb-6">

            {statusItems.map((item) => (
                <motion.div
                    key={item.label}
                    whileHover={{
                        y: -4,
                        scale: 1.02,
                    }}
                    transition={{
                        duration: 0.25,
                    }}
                    className="
          relative
          overflow-hidden
          rounded-3xl
          p-4
          "
                    style={{
                        background: "var(--bg-secondary)",
                        border:
                            "1px solid var(--border-color)",
                        boxShadow: `0 0 20px ${item.color}25`,
                    }}
                >
                    {/* Glow Blob */}

                    <div
                        className="
            absolute
            -top-8
            -right-8
            w-24
            h-24
            rounded-full
            blur-3xl
            animate-pulse
            "
                        style={{
                            background: item.color,
                            opacity: 0.18,
                        }}
                    />

                    <div
                        className="
            relative
            z-10
            flex
            items-center
            justify-between
            "
                    >
                        <div className="flex items-center gap-3">

                            <div
                                className="
                w-10
                h-10
                rounded-xl
                flex
                items-center
                justify-center
                "
                                style={{
                                    background: item.bg,
                                }}
                            >
                                <div
                                    className="
                  w-3
                  h-3
                  rounded-full
                  animate-pulse
                  "
                                    style={{
                                        background: item.color,
                                    }}
                                />
                            </div>

                            <div>

                                <div
                                    className="
                  text-sm
                  font-semibold
                  "
                                    style={{
                                        color:
                                            "var(--text-primary)",
                                    }}
                                >
                                    {item.label}
                                </div>

                                <div
                                    className="text-xs"
                                    style={{
                                        color:
                                            "var(--text-secondary)",
                                    }}
                                >
                                    Live Monitoring
                                </div>

                            </div>

                        </div>

                        <div
                            className="
              px-3
              py-1
              rounded-full
              text-xs
              font-bold
              "
                            style={{
                                background: item.bg,
                                color: item.color,
                            }}
                        >
                            ACTIVE
                        </div>

                    </div>

                </motion.div>
            ))}

        </div>
    );
}

export default LiveStatusBar;