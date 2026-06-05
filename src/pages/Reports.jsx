import {
    FaFilePdf,
    FaFileExcel,
    FaChartBar,
    FaLeaf,
    FaCheckCircle,
    FaRobot,
    FaDownload,
    FaClipboardCheck,
} from "react-icons/fa";

function Reports() {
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
                            Reports & Compliance Center
                        </h1>

                        <p
                            className="mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Executive reporting, compliance management and AI-generated environmental summaries.
                        </p>

                    </div>

                    <div
                        className="px-4 py-2 rounded-xl"
                        style={{
                            background: "#22c55e20",
                            color: "#22c55e",
                        }}
                    >
                        COMPLIANCE ACTIVE
                    </div>

                </div>

            </div>

            {/* KPI ROW */}

            <div className="grid grid-cols-4 gap-6">

                <div className="card p-5">

                    <FaLeaf
                        size={24}
                        color="#22c55e"
                    />

                    <div className="text-4xl font-bold mt-4">
                        96%
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Compliance Score
                    </div>

                </div>

                <div className="card p-5">

                    <FaChartBar
                        size={24}
                        color="#06b6d4"
                    />

                    <div className="text-4xl font-bold mt-4">
                        28
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Reports Generated
                    </div>

                </div>

                <div className="card p-5">

                    <FaRobot
                        size={24}
                        color="#8b5cf6"
                    />

                    <div className="text-4xl font-bold mt-4">
                        94%
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AI Confidence
                    </div>

                </div>

                <div className="card p-5">

                    <FaClipboardCheck
                        size={24}
                        color="#f59e0b"
                    />

                    <div className="text-4xl font-bold mt-4">
                        12
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Audits Passed
                    </div>

                </div>

            </div>

            {/* REPORT DOWNLOAD CENTER */}

            <div className="card p-6">

                <h2 className="text-xl font-semibold mb-5">
                    Report Generation Center
                </h2>

                <div className="grid grid-cols-4 gap-4">

                    <div
                        className="rounded-xl p-5 cursor-pointer"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <FaFilePdf
                            size={28}
                            color="#ef4444"
                        />

                        <div className="mt-4 font-semibold">
                            Daily Report
                        </div>

                        <button
                            className="mt-4 px-4 py-2 rounded-lg"
                            style={{
                                background: "#ef4444",
                                color: "#fff",
                            }}
                        >
                            Download
                        </button>

                    </div>

                    <div
                        className="rounded-xl p-5"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <FaFilePdf
                            size={28}
                            color="#06b6d4"
                        />

                        <div className="mt-4 font-semibold">
                            Weekly Report
                        </div>

                        <button
                            className="mt-4 px-4 py-2 rounded-lg"
                            style={{
                                background: "#06b6d4",
                                color: "#fff",
                            }}
                        >
                            Download
                        </button>

                    </div>

                    <div
                        className="rounded-xl p-5"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <FaFileExcel
                            size={28}
                            color="#22c55e"
                        />

                        <div className="mt-4 font-semibold">
                            Excel Export
                        </div>

                        <button
                            className="mt-4 px-4 py-2 rounded-lg"
                            style={{
                                background: "#22c55e",
                                color: "#fff",
                            }}
                        >
                            Export
                        </button>

                    </div>

                    <div
                        className="rounded-xl p-5"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <FaDownload
                            size={28}
                            color="#8b5cf6"
                        />

                        <div className="mt-4 font-semibold">
                            Compliance Pack
                        </div>

                        <button
                            className="mt-4 px-4 py-2 rounded-lg"
                            style={{
                                background: "#8b5cf6",
                                color: "#fff",
                            }}
                        >
                            Export
                        </button>

                    </div>

                </div>

            </div>

            {/* COMPLIANCE STATUS */}

            <div className="grid grid-cols-2 gap-6">

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Compliance Overview
                    </h2>

                    <div className="space-y-4">

                        <div className="flex justify-between">
                            <span>PM2.5</span>
                            <span className="text-green-500">
                                PASS
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>PM10</span>
                            <span className="text-green-500">
                                PASS
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>VOC</span>
                            <span className="text-green-500">
                                PASS
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>NO₂</span>
                            <span className="text-yellow-500">
                                WARNING
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>CO₂</span>
                            <span className="text-green-500">
                                PASS
                            </span>
                        </div>

                    </div>

                </div>

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Environmental Performance
                    </h2>

                    <div
                        className="h-4 rounded-full"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <div
                            className="h-full rounded-full"
                            style={{
                                width: "96%",
                                background: "#22c55e",
                            }}
                        />
                    </div>

                    <div className="mt-4 text-5xl font-bold">
                        96%
                    </div>

                </div>

            </div>

            {/* AI EXECUTIVE SUMMARY */}

            <div className="card p-6">

                <div className="flex items-center gap-3 mb-5">

                    <FaRobot
                        color="#8b5cf6"
                    />

                    <h2 className="text-xl font-semibold">
                        AI Executive Summary
                    </h2>

                </div>

                <div
                    className="rounded-xl p-5"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    Environmental conditions remained within acceptable limits throughout the reporting period. PM2.5 continues to be the dominant pollutant, contributing approximately 42% of AQI variability. Compliance score remains at 96%, with no major violations detected. AI forecasts indicate stable environmental conditions with moderate AQI fluctuations expected over the next 24 hours.
                </div>

            </div>

            {/* REPORT HISTORY */}

            <div className="card p-6">

                <h2 className="text-xl font-semibold mb-5">
                    Report History
                </h2>

                <div className="space-y-3">

                    {[
                        "Daily Environmental Report - June 05",
                        "Weekly Compliance Summary",
                        "Monthly AQI Performance Review",
                        "AI Forecast Analysis Report",
                    ].map((report) => (
                        <div
                            key={report}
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
                            <span>{report}</span>

                            <button
                                className="px-3 py-2 rounded-lg"
                                style={{
                                    background:
                                        "var(--accent)",
                                    color: "#fff",
                                }}
                            >
                                View
                            </button>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}

export default Reports;