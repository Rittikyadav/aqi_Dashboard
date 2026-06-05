function DeviceHealth() {
    const devices = [
        {
            id: "AQI-01",
            status: "Online",
            latency: "12 ms",
            battery: "98%",
            color: "#22c55e",
        },
        {
            id: "AQI-02",
            status: "Online",
            latency: "8 ms",
            battery: "94%",
            color: "#22c55e",
        },
        {
            id: "AQI-03",
            status: "Warning",
            latency: "35 ms",
            battery: "71%",
            color: "#f59e0b",
        },
        {
            id: "AQI-04",
            status: "Offline",
            latency: "--",
            battery: "--",
            color: "#ef4444",
        },
    ];

    return (
        <div className="card p-5">

            <div className="flex justify-between items-center mb-4">

                <h2
                    className="text-xl font-semibold"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    Device Health
                </h2>

                <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                        background: "#22c55e",
                        color: "#fff",
                    }}
                >
                    3 Online
                </span>

            </div>

            {/* Device List */}

            <div className="space-y-3">

                {devices.map((device) => (
                    <div
                        key={device.id}
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >

                        <div className="flex justify-between items-center mb-2">

                            <div
                                className="font-semibold"
                                style={{
                                    color: "var(--text-primary)",
                                }}
                            >
                                {device.id}
                            </div>

                            <span
                                className="px-2 py-1 rounded text-xs font-semibold"
                                style={{
                                    background: device.color,
                                    color: "#fff",
                                }}
                            >
                                {device.status}
                            </span>

                        </div>

                        <div
                            className="text-sm flex justify-between"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            <span>
                                Latency
                            </span>

                            <span>
                                {device.latency}
                            </span>
                        </div>

                        <div
                            className="text-sm flex justify-between mt-1"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            <span>
                                Battery
                            </span>

                            <span>
                                {device.battery}
                            </span>
                        </div>

                    </div>
                ))}

            </div>

            {/* MQTT Health */}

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
                    MQTT Connection
                </div>

                <div
                    className="font-semibold"
                    style={{
                        color: "#22c55e",
                    }}
                >
                    Connected
                </div>

            </div>

            {/* Network Health */}

            <div className="mt-5">

                <div className="flex justify-between mb-2">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Network Health
                    </span>

                    <span
                        style={{
                            color: "var(--accent)",
                        }}
                    >
                        95%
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
                            width: "95%",
                            background: "#22c55e",
                        }}
                    />
                </div>

            </div>

            {/* Summary */}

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
                    Device Summary
                </div>

                <div
                    className="font-medium"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    Most devices are healthy and actively publishing data. One device requires inspection.
                </div>

            </div>

        </div>
    );
}

export default DeviceHealth;