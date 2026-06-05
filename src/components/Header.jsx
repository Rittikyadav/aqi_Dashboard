import {
    FaBell,
    FaMoon,
    FaSun,
    FaSearch,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

function Header() {
    const [time, setTime] = useState(new Date());

    const { darkMode, toggleTheme } = useTheme();

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="mb-6">
            <div className="premium-header p-6">

                {/* TOP SECTION */}

                <div className="flex items-center justify-between gap-6">

                    {/* LEFT */}

                    <div className="flex items-center gap-5">

                        <div
                            className="
              logo-glow
              w-24
              h-24
              rounded-3xl
              overflow-hidden
              flex
              items-center
              justify-center
              bg-white
              border
              "
                        >
                            <img
                                src="/iitkgp-logo.png"
                                alt="IIT Kharagpur"
                                className="w-16 h-16 object-contain"
                            />
                        </div>

                        <div>

                            <h1
                                className="
                iit-title
                text-5xl
                font-black
                tracking-[0.15em]
                "
                            >
                                IIT KHARAGPUR
                            </h1>

                            <div
                                className="text-xl font-bold mt-1"
                                style={{
                                    color: "var(--text-primary)",
                                }}
                            >
                                Environmental Intelligence Platform
                            </div>

                            <div
                                className="text-sm mt-1"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                AI Powered • Real-Time Monitoring • Smart Analytics
                            </div>

                        </div>

                    </div>

                    {/* SEARCH */}

                    <div className="flex-1 max-w-[550px]">

                        <div
                            className="
              search-glow
              flex
              items-center
              gap-3
              px-5
              py-4
              rounded-2xl
              "
                            style={{
                                background: "var(--bg-tertiary)",
                            }}
                        >
                            <FaSearch
                                style={{
                                    color: "var(--accent)",
                                }}
                            />

                            <input
                                type="text"
                                placeholder="Search sensors, devices, reports..."
                                className="
                bg-transparent
                outline-none
                w-full
                "
                                style={{
                                    color: "var(--text-primary)",
                                }}
                            />
                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="flex items-center gap-4">

                        {/* NOTIFICATIONS */}

                        <button
                            className="
              notification-btn
              relative
              w-14
              h-14
              rounded-2xl
              flex
              items-center
              justify-center
              "
                            style={{
                                background: "var(--bg-tertiary)",
                                border: "1px solid var(--border-color)",
                            }}
                        >
                            <FaBell size={20} />

                            <div
                                className="
                absolute
                top-1
                right-1
                w-5
                h-5
                rounded-full
                bg-red-500
                text-white
                text-xs
                flex
                items-center
                justify-center
                animate-pulse
                "
                            >
                                3
                            </div>
                        </button>

                        {/* THEME */}

                        <button
                            onClick={toggleTheme}
                            className="
              w-14
              h-14
              rounded-2xl
              flex
              items-center
              justify-center
              transition-all
              duration-300
              hover:scale-105
              "
                            style={{
                                background: "var(--bg-tertiary)",
                                border: "1px solid var(--border-color)",
                            }}
                        >
                            {darkMode ? (
                                <FaSun
                                    size={20}
                                    className="text-yellow-400"
                                />
                            ) : (
                                <FaMoon
                                    size={20}
                                    className="text-blue-500"
                                />
                            )}
                        </button>

                        {/* PROFILE */}

                        <div
                            className="
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-2xl
              "
                            style={{
                                background: "var(--bg-tertiary)",
                                border: "1px solid var(--border-color)",
                            }}
                        >
                            <div
                                className="
                w-12
                h-12
                rounded-full
                bg-gradient-to-r
                from-blue-600
                to-cyan-500
                "
                            />

                            <div>

                                <div
                                    className="font-semibold"
                                    style={{
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    Control Operator
                                </div>

                                <div
                                    className="text-xs"
                                    style={{
                                        color: "var(--text-secondary)",
                                    }}
                                >
                                    IIT KGP Research Lab
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* STATUS BAR */}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

                    <div className="flex flex-wrap gap-3">

                        <div className="status-chip">
                            <span className="status-dot" />
                            MQTT Online
                        </div>

                        <div className="status-chip">
                            <span className="status-dot" />
                            AI Analytics Online
                        </div>

                        <div className="status-chip">
                            <span className="status-dot" />
                            Cloud Database
                        </div>

                        <div className="status-chip">
                            <span className="status-dot" />
                            14 Parameters Active
                        </div>

                    </div>

                    {/* CLOCK */}

                    <div className="text-right">

                        <div
                            className="text-sm"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            ENVIRONMENTAL CONTROL CENTER
                        </div>

                        <div
                            className="
              text-3xl
              font-black
              tracking-widest
              "
                        >
                            {time.toLocaleTimeString("en-IN", {
                                hour12: false,
                            })}
                        </div>

                        <div
                            className="text-sm"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            {time.toDateString()}
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default Header;