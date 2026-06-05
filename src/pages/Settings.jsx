import {
    FaMoon,
    FaBell,
    FaDatabase,
    FaRobot,
    FaUserShield,
    FaWifi,
    FaServer,
    FaKey,
    FaShieldAlt,
    FaCog,
    FaCheckCircle,
} from "react-icons/fa";

function Settings() {
    return (
        <div className="space-y-6">

            {/* HEADER */}

            <div className="card p-6">

                <div className="flex justify-between items-center">

                    <div>

                        <h1
                            className="text-3xl font-bold"
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            Platform Administration Center
                        </h1>

                        <p
                            className="mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Configure platform services, AI systems, notifications and infrastructure.
                        </p>

                    </div>

                    <div
                        className="px-4 py-2 rounded-xl"
                        style={{
                            background: "#22c55e20",
                            color: "#22c55e",
                        }}
                    >
                        SYSTEM HEALTHY
                    </div>

                </div>

            </div>

            {/* SYSTEM STATUS */}

            <div className="grid grid-cols-4 gap-6">

                <div className="card p-5">

                    <FaServer
                        size={24}
                        color="#22c55e"
                    />

                    <div className="text-4xl font-bold mt-4">
                        99.8%
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        System Uptime
                    </div>

                </div>

                <div className="card p-5">

                    <FaDatabase
                        size={24}
                        color="#06b6d4"
                    />

                    <div className="text-4xl font-bold mt-4">
                        Online
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Database
                    </div>

                </div>

                <div className="card p-5">

                    <FaRobot
                        size={24}
                        color="#8b5cf6"
                    />

                    <div className="text-4xl font-bold mt-4">
                        Active
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AI Engine
                    </div>

                </div>

                <div className="card p-5">

                    <FaWifi
                        size={24}
                        color="#f59e0b"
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

            </div>

            {/* CONFIGURATION GRID */}

            <div className="grid grid-cols-3 gap-6">

                {/* APPEARANCE */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaMoon color="#8b5cf6" />

                        <h2 className="text-xl font-semibold">
                            Appearance
                        </h2>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        Theme Mode

                        <div className="mt-3 text-green-500">
                            Auto Theme Enabled
                        </div>

                    </div>

                </div>

                {/* MQTT */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaWifi color="#06b6d4" />

                        <h2 className="text-xl font-semibold">
                            MQTT Broker
                        </h2>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        Broker Status

                        <div className="mt-3 text-green-500">
                            Connected
                        </div>

                    </div>

                </div>

                {/* DATABASE */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaDatabase color="#22c55e" />

                        <h2 className="text-xl font-semibold">
                            Database
                        </h2>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        PostgreSQL

                        <div className="mt-3 text-green-500">
                            Healthy
                        </div>

                    </div>

                </div>

            </div>

            {/* AI CONFIG */}

            <div className="card p-6">

                <div className="flex items-center gap-3 mb-5">

                    <FaRobot color="#8b5cf6" />

                    <h2 className="text-xl font-semibold">
                        AI Configuration
                    </h2>

                </div>

                <div className="grid grid-cols-3 gap-4">

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        Forecast Confidence
                        <div className="mt-3 font-bold">
                            94%
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        Anomaly Threshold
                        <div className="mt-3 font-bold">
                            High
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        AI Status
                        <div className="mt-3 text-green-500">
                            Running
                        </div>
                    </div>

                </div>

            </div>

            {/* USERS */}

            <div className="card p-6">

                <div className="flex items-center gap-3 mb-5">

                    <FaUserShield color="#06b6d4" />

                    <h2 className="text-xl font-semibold">
                        User Roles
                    </h2>

                </div>

                <div className="space-y-3">

                    <div
                        className="flex justify-between p-4 rounded-xl"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <span>Administrator</span>
                        <span className="text-green-500">
                            Active
                        </span>
                    </div>

                    <div
                        className="flex justify-between p-4 rounded-xl"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <span>Operator</span>
                        <span className="text-green-500">
                            Active
                        </span>
                    </div>

                    <div
                        className="flex justify-between p-4 rounded-xl"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <span>Viewer</span>
                        <span className="text-green-500">
                            Active
                        </span>
                    </div>

                </div>

            </div>

            {/* SECURITY */}

            <div className="grid grid-cols-2 gap-6">

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaKey color="#f59e0b" />

                        <h2 className="text-xl font-semibold">
                            API Security
                        </h2>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        API Keys Active
                        <div className="mt-3 text-green-500">
                            Protected
                        </div>
                    </div>

                </div>

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaShieldAlt color="#22c55e" />

                        <h2 className="text-xl font-semibold">
                            Security Status
                        </h2>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        Platform Secure
                        <div className="mt-3 text-green-500">
                            No Threats Detected
                        </div>
                    </div>

                </div>

            </div>

            {/* AUDIT LOG */}

            <div className="card p-6">

                <div className="flex items-center gap-3 mb-5">

                    <FaCog color="#06b6d4" />

                    <h2 className="text-xl font-semibold">
                        System Audit Log
                    </h2>

                </div>

                <div className="space-y-3">

                    {[
                        "MQTT Broker Connected",
                        "AI Forecast Model Updated",
                        "Database Backup Completed",
                        "Environmental Report Generated",
                        "User Login Successful",
                    ].map((log) => (
                        <div
                            key={log}
                            className="
              flex
              items-center
              gap-3
              p-4
              rounded-xl
              "
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            <FaCheckCircle
                                color="#22c55e"
                            />

                            {log}
                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}

export default Settings;