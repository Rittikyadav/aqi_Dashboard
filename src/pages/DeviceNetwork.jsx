import {
    FaWifi,
    FaMicrochip,
    FaBatteryThreeQuarters,
    FaServer,
    FaCheckCircle,
    FaExclamationTriangle,
    FaBroadcastTower,
    FaCloud,
} from "react-icons/fa";

function DeviceNetwork() {
    return (
        <div className="space-y-6">

            {/* Header */}

            <div className="card p-6">

                <div className="flex justify-between items-center">

                    <div>

                        <h1
                            className="text-3xl font-bold"
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            IoT Device Network
                        </h1>

                        <p
                            className="mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Real-time monitoring of sensors, MQTT communication and network health.
                        </p>

                    </div>

                    <div
                        className="px-4 py-2 rounded-xl"
                        style={{
                            background: "#22c55e20",
                            color: "#22c55e",
                        }}
                    >
                        14 DEVICES ONLINE
                    </div>

                </div>

            </div>

            {/* KPI ROW */}

            <div className="grid grid-cols-4 gap-6">

                <div className="card p-5">

                    <FaMicrochip
                        size={24}
                        color="#06b6d4"
                    />

                    <div className="text-4xl font-bold mt-4">
                        14
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Active Sensors
                    </div>

                </div>

                <div className="card p-5">

                    <FaWifi
                        size={24}
                        color="#22c55e"
                    />

                    <div className="text-4xl font-bold mt-4">
                        98%
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Connectivity
                    </div>

                </div>

                <div className="card p-5">

                    <FaCloud
                        size={24}
                        color="#8b5cf6"
                    />

                    <div className="text-4xl font-bold mt-4">
                        MQTT
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Connected
                    </div>

                </div>

                <div className="card p-5">

                    <FaServer
                        size={24}
                        color="#f59e0b"
                    />

                    <div className="text-4xl font-bold mt-4">
                        12ms
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Avg Latency
                    </div>

                </div>

            </div>

            {/* NETWORK MAP */}

            <div className="grid grid-cols-3 gap-6">

                <div className="col-span-2 card p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Sensor Network Topology
                    </h2>

                    <div
                        className="relative h-[450px] rounded-xl"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >

                        {/* MQTT */}

                        <div
                            className="
              absolute
              top-8
              left-1/2
              -translate-x-1/2
              "
                        >
                            <div
                                className="
                w-24
                h-24
                rounded-full
                flex
                items-center
                justify-center
                "
                                style={{
                                    background: "#06b6d4",
                                    color: "#fff",
                                }}
                            >
                                MQTT
                            </div>
                        </div>

                        {/* Sensors */}

                        {[
                            "AQI-01",
                            "AQI-02",
                            "AQI-03",
                            "AQI-04",
                            "AQI-05",
                            "AQI-06",
                        ].map((sensor, i) => (
                            <div
                                key={sensor}
                                className="absolute"
                                style={{
                                    top: `${180 + (i % 2) * 120}px`,
                                    left: `${80 + i * 120}px`,
                                }}
                            >
                                <div
                                    className="
                  w-16
                  h-16
                  rounded-full
                  flex
                  items-center
                  justify-center
                  animate-pulse
                  "
                                    style={{
                                        background: "#22c55e",
                                        color: "#fff",
                                    }}
                                >
                                    <FaMicrochip />
                                </div>

                                <div className="text-xs mt-2 text-center">
                                    {sensor}
                                </div>

                            </div>
                        ))}

                    </div>

                </div>

                {/* NETWORK HEALTH */}

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Network Health
                    </h2>

                    <div className="space-y-4">

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            <div className="flex justify-between">

                                <span>MQTT Broker</span>

                                <span className="text-green-500">
                                    Online
                                </span>

                            </div>
                        </div>

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            <div className="flex justify-between">

                                <span>Database</span>

                                <span className="text-green-500">
                                    Healthy
                                </span>

                            </div>
                        </div>

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            <div className="flex justify-between">

                                <span>Packet Loss</span>

                                <span className="text-green-500">
                                    0.2%
                                </span>

                            </div>
                        </div>

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            <div className="flex justify-between">

                                <span>Uptime</span>

                                <span className="text-green-500">
                                    99.8%
                                </span>

                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* SENSOR TABLE */}

            <div className="card p-5">

                <h2 className="text-xl font-semibold mb-5">
                    Sensor Inventory
                </h2>

                <div className="space-y-3">

                    {[
                        "AQI-01",
                        "AQI-02",
                        "AQI-03",
                        "AQI-04",
                        "AQI-05",
                    ].map((sensor) => (
                        <div
                            key={sensor}
                            className="
              flex
              justify-between
              items-center
              p-4
              rounded-xl
              "
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >

                            <div className="flex items-center gap-4">

                                <FaMicrochip />

                                <span>{sensor}</span>

                            </div>

                            <div className="flex gap-8">

                                <div>
                                    <FaBatteryThreeQuarters
                                        color="#22c55e"
                                    />
                                </div>

                                <div>
                                    <FaBroadcastTower
                                        color="#06b6d4"
                                    />
                                </div>

                                <div>
                                    <FaCheckCircle
                                        color="#22c55e"
                                    />
                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

            {/* MQTT MONITOR */}

            <div className="card p-5">

                <h2 className="text-xl font-semibold mb-5">
                    MQTT Monitor
                </h2>

                <div className="grid grid-cols-4 gap-4">

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Topic
                        <div className="font-bold mt-2">
                            aqi/site01
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Messages/sec
                        <div className="font-bold mt-2">
                            58
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Subscribers
                        <div className="font-bold mt-2">
                            4
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Throughput
                        <div className="font-bold mt-2">
                            1.8 MB/s
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default DeviceNetwork;