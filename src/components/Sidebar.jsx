import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import {
    FaChartLine,
    FaRobot,
    FaBell,
    FaFileAlt,
    FaCog,
    FaHeartbeat,
    FaSatelliteDish,
    FaChevronLeft,
    FaChevronRight,
    FaLeaf,
    FaWind,
    FaNetworkWired,
    FaCubes,
} from "react-icons/fa";

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    const menuItems = [
        {
            icon: <FaLeaf />,
            label: "Dashboard",
            path: "/",
        },
        {
            icon: <FaChartLine />,
            label: "Analytics",
            path: "/analytics",
        },
        {
            icon: <FaRobot />,
            label: "AI Insights",
            path: "/ai-insights",
        },
        {
            icon: <FaBell />,
            label: "Alarm Center",
            path: "/alarm-center",
        },
        {
            icon: <FaHeartbeat />,
            label: "Health Risk",
            path: "/health-risk",
        },
        {
            icon: <FaSatelliteDish />,
            label: "Device Network",
            path: "/device-network",
        },
        {
            icon: <FaCubes />,
            label: "Digital Twin",
            path: "/digital-twin",
        },
        {
            icon: <FaFileAlt />,
            label: "Reports",
            path: "/reports",
        },
        {
            icon: <FaCog />,
            label: "Settings",
            path: "/settings",
        },
    ];

    return (
        <motion.div
            animate={{ width: collapsed ? 90 : 300 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen p-4 relative border-r"
            style={{
                background: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
            }}
        >
            {/* Collapse button */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute top-6 -right-4 p-2 rounded-full text-white shadow-lg z-50"
                style={{ background: "var(--accent)" }}
            >
                {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
            </button>

            {/* LOGO */}
            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div
                        className="p-3 rounded-xl"
                        style={{ background: "var(--bg-tertiary)" }}
                    >
                        <FaWind size={22} color="var(--accent)" />
                    </div>

                    {!collapsed && (
                        <div>
                            <div
                                className="text-xl font-bold"
                                style={{ color: "var(--text-primary)" }}
                            >
                                AQI OS
                            </div>
                            <div
                                className="text-xs"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                Intelligence Platform
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* SYSTEM HEALTH */}
            {!collapsed && (
                <div
                    className="rounded-xl p-4 mb-4"
                    style={{ background: "var(--bg-tertiary)" }}
                >
                    <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
                        System Health
                    </div>
                    <div className="text-2xl font-bold mt-1" style={{ color: "#22c55e" }}>
                        98%
                    </div>
                    <div
                        className="h-2 rounded-full mt-3 overflow-hidden"
                        style={{ background: "rgba(255,255,255,0.08)" }}
                    >
                        <div className="h-full" style={{ width: "98%", background: "#22c55e" }} />
                    </div>
                </div>
            )}

            {/* AI STATUS */}
            {!collapsed && (
                <div
                    className="rounded-xl p-4 mb-6"
                    style={{ background: "var(--bg-tertiary)" }}
                >
                    <div className="flex justify-between">
                        <span style={{ color: "var(--text-secondary)" }}>AI Engine</span>
                        <span style={{ color: "#22c55e" }}>Online</span>
                    </div>
                    <div className="mt-2" style={{ color: "var(--text-primary)" }}>
                        Confidence
                    </div>
                    <div className="text-xl font-bold" style={{ color: "var(--accent)" }}>
                        94%
                    </div>
                </div>
            )}

            {/* NAVIGATION */}
            <div className="space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/"}
                    >
                        {({ isActive }) => (
                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                className="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all"
                                style={{
                                    background: isActive ? "var(--accent)" : "transparent",
                                    color: isActive ? "#fff" : "var(--text-secondary)",
                                    boxShadow: isActive
                                        ? "0 0 20px rgba(0,255,200,.25)"
                                        : "none",
                                }}
                            >
                                <div className="text-lg">{item.icon}</div>
                                {!collapsed && <span>{item.label}</span>}
                            </motion.div>
                        )}
                    </NavLink>
                ))}
            </div>

            {/* FOOTER */}
            {!collapsed && (
                <div className="absolute bottom-5 left-4 right-4">
                    <div
                        className="rounded-xl p-4"
                        style={{ background: "var(--bg-tertiary)" }}
                    >
                        <div className="flex items-center gap-2">
                            <FaNetworkWired color="#06b6d4" />
                            <span style={{ color: "var(--text-secondary)" }}>MQTT Broker</span>
                        </div>
                        <div className="mt-2 font-semibold" style={{ color: "var(--text-primary)" }}>
                            Connected
                        </div>
                        <div className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
                            14 Sensors Publishing
                        </div>
                    </div>
                </div>
            )}
        </motion.div>
    );
}

export default Sidebar;
