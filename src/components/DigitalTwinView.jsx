import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Asset imports ────────────────────────────────────────────────
import iitLogo from "../assets/digitalTwin/iitkgp-logo.png";
import imgPm from "../assets/digitalTwin/pm.png";
import imgScd30 from "../assets/digitalTwin/scd30.png";
import imgBme688 from "../assets/digitalTwin/bme688.png";
import imgWinsenCo from "../assets/digitalTwin/winsen-co.png";
import imgOxygen from "../assets/digitalTwin/oxygen-sensor.png";
import imgNh3 from "../assets/digitalTwin/taguchi-nh3.png";
import imgNo2 from "../assets/digitalTwin/taguchi-no2.png";
import imgAds1115 from "../assets/digitalTwin/ads1115.png";
import imgLm2596 from "../assets/digitalTwin/lm2596.png";
import imgMp1584 from "../assets/digitalTwin/mp1584.png";
import imgPower from "../assets/digitalTwin/power-adapter.png";
import imgEsp32 from "../assets/digitalTwin/esp32-devkit-v1.png";
import imgMqtt from "../assets/digitalTwin/mqtt.png";
import imgCloud from "../assets/digitalTwin/cloud.png";
import imgAi from "../assets/digitalTwin/ai.png";
import imgDashboard from "../assets/digitalTwin/dashboard.png";
import imgApp from "../assets/digitalTwin/app.png";
import imgGui from "../assets/digitalTwin/gui.png";

// ─── Sensor config ────────────────────────────────────────────────
const SENSOR_CONFIG = [
    { id: "pm", label: "PM SENSOR", unit: "μg/m³ PM2.5", base: 20.4, noise: 1.5, decimals: 1, color: "#06b6d4", img: imgPm },
    { id: "co2", label: "SCD30", unit: "ppm CO₂", base: 1013, noise: 8, decimals: 0, color: "#06b6d4", img: imgScd30 },
    { id: "voc", label: "BME688", unit: "IAQ / VOC", base: 25, noise: 3, decimals: 0, color: "#06b6d4", img: imgBme688 },
    { id: "co", label: "CO SENSOR", unit: "ppm CO", base: 0.05, noise: 0.01, decimals: 2, color: "#f59e0b", img: imgWinsenCo },
    { id: "o2", label: "O₂ SENSOR", unit: "% O₂", base: 20.9, noise: 0.05, decimals: 1, color: "#22c55e", img: imgOxygen },
    { id: "nh3", label: "NH₃ TAGUCHI", unit: "ppm NH₃", base: 10, noise: 1.5, decimals: 0, color: "#a855f7", img: imgNh3 },
    { id: "no2", label: "NO₂ TAGUCHI", unit: "ppm NO₂", base: 0.5, noise: 0.08, decimals: 2, color: "#ef4444", img: imgNo2 },
];

const POWER_NODES = [
    { label: "POWER SUPPLY", value: "12V", sub: "DC INPUT", color: "#f59e0b", img: imgPower },
    { label: "LM2596 BUCK", value: "5V", sub: "REGULATED", color: "#f59e0b", img: imgLm2596 },
    { label: "MP1584 BUCK", value: "3.3V", sub: "REGULATED", color: "#f59e0b", img: imgMp1584 },
    { label: "ADS1115 ADC", value: "16-bit", sub: "I²C INTERFACE", color: "#06b6d4", img: imgAds1115 },
];

const VIZ_NODES = [
    { label: "DASHBOARD", sub: "Live Web UI", color: "#22c55e", img: imgDashboard },
    { label: "MOBILE APP", sub: "Remote Access", color: "#f59e0b", img: imgApp },
    { label: "LOCAL GUI", sub: "Control Panel", color: "#ef4444", img: imgGui },
];

// ─── Helpers ──────────────────────────────────────────────────────
function jitter(base, noise, decimals) {
    return (base + (Math.random() - 0.5) * 2 * noise).toFixed(decimals);
}

function useInterval(fn, ms) {
    const cb = useRef(fn);
    useEffect(() => { cb.current = fn; }, [fn]);
    useEffect(() => {
        const id = setInterval(() => cb.current(), ms);
        return () => clearInterval(id);
    }, [ms]);
}

// ─── Pulse ring ───────────────────────────────────────────────────
function PulseRing({ color }) {
    return (
        <span className="relative inline-flex h-3 w-3 flex-shrink-0">
            <motion.span
                className="absolute inline-flex h-full w-full rounded-full"
                style={{ backgroundColor: color, opacity: 0.6 }}
                animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
            <span className="relative inline-flex rounded-full h-3 w-3" style={{ backgroundColor: color }} />
        </span>
    );
}

// ─── Layer label ──────────────────────────────────────────────────
function LayerLabel({ children }) {
    return (
        <div className="flex items-center gap-3 mb-2">
            <span className="text-[9px] font-mono tracking-[3px] text-slate-500 uppercase whitespace-nowrap">
                {children}
            </span>
            <div className="flex-1 h-px bg-slate-800" />
        </div>
    );
}

// ─── Animated dashed vertical connector ──────────────────────────
function DashedConnector({ color = "#06b6d4", height = 32 }) {
    return (
        <div className="flex justify-center" style={{ height }}>
            <motion.div
                style={{
                    width: 1,
                    height: "100%",
                    background: `repeating-linear-gradient(to bottom, ${color}99 0px, ${color}99 5px, transparent 5px, transparent 9px)`,
                    backgroundSize: "1px 14px",
                }}
                animate={{ backgroundPosition: ["0px 0px", "0px -28px"] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}

// ─── Fanout SVG lines ─────────────────────────────────────────────
function FanoutConnector({ colors }) {
    const count = colors.length;
    return (
        <div className="relative w-full" style={{ height: 36 }}>
            <svg width="100%" height="36" className="absolute inset-0">
                {colors.map((col, i) => {
                    const pct = ((i + 0.5) / count) * 100;
                    return (
                        <motion.line
                            key={i}
                            x1={`${pct}%`} y1="0"
                            x2="50%" y2="36"
                            stroke={col}
                            strokeWidth="0.8"
                            strokeDasharray="5 4"
                            strokeOpacity="0.55"
                            animate={{ strokeDashoffset: [0, -18] }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                        />
                    );
                })}
            </svg>
        </div>
    );
}

// ─── Fork lines (one source → multiple targets) ───────────────────
function ForkConnector({ targets }) {
    return (
        <div className="relative w-full" style={{ height: 36 }}>
            <svg width="100%" height="36" className="absolute inset-0">
                {targets.map(([xPct, col], i) => (
                    <motion.line
                        key={i}
                        x1="50%" y1="0"
                        x2={xPct} y2="36"
                        stroke={col}
                        strokeWidth="1"
                        strokeDasharray="5 4"
                        strokeOpacity="0.65"
                        animate={{ strokeDashoffset: [0, -18] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "linear", delay: i * 0.15 }}
                    />
                ))}
            </svg>
        </div>
    );
}

// ─── Sensor card (image + live value) ────────────────────────────
function SensorCard({ label, unit, value, color, img }) {
    const [flash, setFlash] = useState(false);
    const prev = useRef(value);

    useEffect(() => {
        if (prev.current !== value) {
            setFlash(true);
            const t = setTimeout(() => setFlash(false), 300);
            prev.current = value;
            return () => clearTimeout(t);
        }
    }, [value]);

    return (
        <motion.div
            whileHover={{ scale: 1.05, y: -4 }}
            className="relative rounded-xl overflow-hidden flex flex-col items-center gap-1 p-2"
            style={{
                background: "#0f172a",
                border: `1px solid ${color}44`,
                boxShadow: `0 0 20px ${color}15`,
            }}
        >
            {/* glow */}
            <div className="absolute inset-0 opacity-[0.08] blur-2xl pointer-events-none" style={{ background: color }} />

            {/* label */}
            <span className="text-[8px] font-mono tracking-widest z-10 mt-1" style={{ color }}>
                {label}
            </span>

            {/* component image */}
            <div className="relative z-10 w-full flex justify-center" style={{ height: 56 }}>
                <img
                    src={img}
                    alt={label}
                    className="h-full object-contain drop-shadow-lg"
                    style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
                />
            </div>

            {/* live value */}
            <AnimatePresence mode="popLayout">
                <motion.span
                    key={value}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.22 }}
                    className="text-base font-bold font-mono z-10 leading-none"
                    style={{
                        color: flash ? color : "#e2e8f0",
                        textShadow: flash ? `0 0 10px ${color}` : "none",
                        transition: "color 0.3s, text-shadow 0.3s",
                    }}
                >
                    {value}
                </motion.span>
            </AnimatePresence>

            <span className="text-[7px] font-mono z-10 text-slate-500 leading-none mb-1">{unit}</span>

            <PulseRing color={color} />
        </motion.div>
    );
}

// ─── Power / ADC card (image + static value) ─────────────────────
function PowerCard({ label, value, sub, color, img }) {
    return (
        <motion.div
            whileHover={{ scale: 1.04, y: -3 }}
            className="relative rounded-xl overflow-hidden flex flex-col items-center gap-1 p-2"
            style={{
                background: "#0f172a",
                border: `1px solid ${color}44`,
                boxShadow: `0 0 18px ${color}15`,
            }}
        >
            <div className="absolute inset-0 opacity-[0.08] blur-2xl pointer-events-none" style={{ background: color }} />
            <span className="text-[8px] font-mono tracking-widest z-10 mt-1" style={{ color }}>{label}</span>
            <div className="relative z-10 w-full flex justify-center" style={{ height: 52 }}>
                <img
                    src={img}
                    alt={label}
                    className="h-full object-contain"
                    style={{ filter: `drop-shadow(0 0 6px ${color}44)` }}
                />
            </div>
            <span className="text-lg font-bold font-mono z-10 text-slate-100 leading-none">{value}</span>
            <span className="text-[7px] font-mono z-10 text-slate-500 leading-none mb-1">{sub}</span>
        </motion.div>
    );
}

// ─── ESP32 node ───────────────────────────────────────────────────
function Esp32Node({ rssi }) {
    const [txBlink, setTxBlink] = useState(true);
    useInterval(() => setTxBlink((v) => !v), 700);

    return (
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative rounded-2xl overflow-hidden mx-auto"
            style={{
                background: "#0f172a",
                border: "1.5px solid #3b82f6",
                boxShadow: "0 0 32px #3b82f620",
                maxWidth: 520,
            }}
        >
            <div className="absolute inset-0 opacity-[0.07] blur-3xl pointer-events-none" style={{ background: "#3b82f6" }} />

            {/* circuit trace decorations */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.15]" aria-hidden="true">
                <line x1="16" y1="18" x2="110" y2="18" stroke="#3b82f6" strokeWidth="0.5" />
                <line x1="16" y1="26" x2="75" y2="26" stroke="#3b82f6" strokeWidth="0.5" />
                <line x1="75" y1="18" x2="75" y2="36" stroke="#3b82f6" strokeWidth="0.5" />
                <line x1="65%" y1="18" x2="96%" y2="18" stroke="#3b82f6" strokeWidth="0.5" />
                <line x1="75%" y1="26" x2="96%" y2="26" stroke="#3b82f6" strokeWidth="0.5" />
            </svg>

            <div className="relative z-10 flex items-center gap-5 px-5 py-3">
                {/* ESP32 image */}
                <img
                    src={imgEsp32}
                    alt="ESP32 DevKit"
                    className="h-20 object-contain flex-shrink-0"
                    style={{ filter: "drop-shadow(0 0 10px #3b82f688)" }}
                />

                <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[10px] font-mono tracking-[3px] text-blue-400 font-bold">
                        ESP32 DEVKIT V1
                    </span>
                    <motion.span
                        className="text-sm font-mono text-blue-300 font-semibold"
                        animate={{ opacity: [1, 0.6, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        WiFi ● MQTT ● RSSI {rssi} dBm
                    </motion.span>
                    <span className="text-[9px] font-mono text-slate-500">
                        240MHz Dual-Core • 520KB SRAM • 802.11 b/g/n
                    </span>

                    <div className="flex items-center gap-6 mt-1">
                        {/* WiFi waves */}
                        <svg width="52" height="20" aria-hidden="true">
                            {[14, 10, 6].map((r, i) => (
                                <motion.path
                                    key={i}
                                    d={`M 26 18 Q ${26 - r} ${18 - r * 0.7} ${26 - r * 2} 18`}
                                    fill="none" stroke="#3b82f6" strokeWidth="1" strokeLinecap="round"
                                    animate={{ opacity: [0.25, 1, 0.25] }}
                                    transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }}
                                />
                            ))}
                            <circle cx="26" cy="18" r="2" fill="#3b82f6" />
                        </svg>
                        {/* TX / RX */}
                        <div className="flex items-center gap-3">
                            {[["TX", "#22c55e", txBlink], ["RX", "#f59e0b", !txBlink]].map(([lbl, col, on]) => (
                                <div key={lbl} className="flex items-center gap-1">
                                    <motion.div
                                        className="w-2 h-2 rounded-full"
                                        style={{ backgroundColor: col }}
                                        animate={{ opacity: on ? 1 : 0.15 }}
                                        transition={{ duration: 0.1 }}
                                    />
                                    <span className="text-[8px] font-mono text-slate-500">{lbl}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

// ─── MQTT node ────────────────────────────────────────────────────
function MqttNode() {
    return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative rounded-xl overflow-hidden mx-auto flex items-center gap-4 px-5 py-3"
            style={{
                background: "#0f172a",
                border: "1px solid #06b6d444",
                boxShadow: "0 0 18px #06b6d415",
                maxWidth: 280,
            }}
        >
            <div className="absolute inset-0 opacity-[0.07] blur-2xl pointer-events-none" style={{ background: "#06b6d4" }} />
            <img src={imgMqtt} alt="MQTT" className="h-10 object-contain z-10 flex-shrink-0"
                style={{ filter: "drop-shadow(0 0 6px #06b6d466)" }} />
            <div className="flex flex-col z-10">
                <span className="text-[9px] font-mono tracking-widest text-cyan-400">MQTT BROKER</span>
                <span className="text-sm font-mono text-slate-200">QoS 1 • TLS 1.3</span>
                <div className="flex gap-1 mt-1">
                    {[0, 0.3, 0.6].map((d) => (
                        <motion.div key={d} className="w-2 h-2 rounded-full bg-green-400"
                            animate={{ opacity: [1, 0.2, 1] }}
                            transition={{ duration: 1.2, repeat: Infinity, delay: d }} />
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

// ─── Cloud / AI node ──────────────────────────────────────────────
function CloudNode({ color, label, img, valueLine, subLine, badges }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            className="relative rounded-xl overflow-hidden flex items-center gap-4 px-4 py-3"
            style={{
                background: "#0f172a",
                border: `1px solid ${color}44`,
                boxShadow: `0 0 24px ${color}15`,
            }}
        >
            <div className="absolute inset-0 opacity-[0.07] blur-3xl pointer-events-none" style={{ background: color }} />
            <img src={img} alt={label} className="h-14 object-contain flex-shrink-0 z-10"
                style={{ filter: `drop-shadow(0 0 8px ${color}66)` }} />
            <div className="flex flex-col z-10">
                <span className="text-[9px] font-mono tracking-widest" style={{ color }}>{label}</span>
                <AnimatePresence mode="popLayout">
                    <motion.span key={valueLine}
                        initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="text-lg font-bold font-mono text-slate-100">{valueLine}</motion.span>
                </AnimatePresence>
                <span className="text-[8px] font-mono text-slate-500">{subLine}</span>
                <div className="flex gap-3 mt-1">
                    {badges.map(({ dot, text, delay }) => (
                        <div key={text} className="flex items-center gap-1">
                            <motion.div className="w-2 h-2 rounded-full" style={{ backgroundColor: dot }}
                                animate={{ opacity: [1, 0.2, 1] }}
                                transition={{ duration: 1.2, repeat: Infinity, delay }} />
                            <span className="text-[8px] font-mono text-slate-500">{text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

// ─── Viz node ─────────────────────────────────────────────────────
function VizNode({ label, sub, color, img }) {
    return (
        <motion.div
            whileHover={{ scale: 1.04, y: -3 }}
            className="relative rounded-xl overflow-hidden flex flex-col items-center gap-1 p-3"
            style={{
                background: "#0f172a",
                border: `1px solid ${color}44`,
                boxShadow: `0 0 18px ${color}15`,
            }}
        >
            <div className="absolute inset-0 opacity-[0.07] blur-2xl pointer-events-none" style={{ background: color }} />
            <span className="text-[8px] font-mono tracking-widest z-10" style={{ color }}>{label}</span>
            <img src={img} alt={label} className="h-14 object-contain z-10"
                style={{ filter: `drop-shadow(0 0 8px ${color}55)` }} />
            <span className="text-sm font-mono text-slate-200 z-10">{sub}</span>
            <PulseRing color={color} />
        </motion.div>
    );
}

// ─── Main export ──────────────────────────────────────────────────
export default function DigitalTwin() {
    const initVals = () =>
        Object.fromEntries(SENSOR_CONFIG.map((s) => [s.id, jitter(s.base, 0, s.decimals)]));

    const [vals, setVals] = useState(initVals);
    const [records, setRecords] = useState(1200441);
    const [rssi, setRssi] = useState(-54);
    const [time, setTime] = useState("");

    useInterval(() => {
        setVals(Object.fromEntries(
            SENSOR_CONFIG.map((s) => [s.id, jitter(s.base, s.noise, s.decimals)])
        ));
        setRecords((r) => r + 1);
    }, 2000);

    useInterval(() => setRssi(-50 - Math.floor(Math.random() * 12)), 4000);
    useInterval(() => setTime(new Date().toLocaleTimeString()), 1000);

    return (
        <div
            className="min-h-screen p-4 font-mono"
            style={{
                background: "#020817",
                backgroundImage: `
          linear-gradient(rgba(6,182,212,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px)
        `,
                backgroundSize: "24px 24px",
            }}
        >
            {/* ── HEADER ── */}
            <div className="flex items-center justify-between px-4 py-2 rounded-xl mb-5"
                style={{ background: "#0a0f1e", border: "1px solid #1e293b" }}>
                <div className="flex items-center gap-3">
                    <img src={iitLogo} className="h-10" alt="IIT KGP" />
                    <div>
                        <div className="text-sm font-bold tracking-widest text-slate-100">
                            ENGINEERING COMMAND CENTRE
                        </div>
                        <div className="text-[9px] tracking-wider text-slate-500">
                            IIT KHARAGPUR ENVIRONMENTAL INTELLIGENCE PLATFORM
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <PulseRing color="#22c55e" />
                        <span className="text-[10px] tracking-widest text-green-400">LIVE</span>
                    </div>
                    <span className="text-[10px] text-slate-500">{time}</span>
                    <motion.div className="w-2 h-2 rounded-full bg-red-400"
                        animate={{ opacity: [1, 0.2, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }} />
                </div>
            </div>

            {/* ── SENSORS ── */}
            <LayerLabel>Sensor Layer</LayerLabel>
            <div className="grid grid-cols-7 gap-2">
                {SENSOR_CONFIG.map((s) => (
                    <SensorCard key={s.id} {...s} value={vals[s.id]} />
                ))}
            </div>

            <FanoutConnector colors={SENSOR_CONFIG.map((s) => s.color)} />

            {/* ── POWER + ADC ── */}
            <LayerLabel>Power + ADC Layer</LayerLabel>
            <div className="grid grid-cols-4 gap-3">
                {POWER_NODES.map((n) => <PowerCard key={n.label} {...n} />)}
            </div>

            <FanoutConnector colors={POWER_NODES.map((n) => n.color)} />

            {/* ── ESP32 ── */}
            <LayerLabel>Microcontroller Layer</LayerLabel>
            <Esp32Node rssi={rssi} />

            <DashedConnector color="#3b82f6" height={32} />

            {/* ── MQTT ── */}
            <LayerLabel>Transmission Layer — MQTT / WiFi</LayerLabel>
            <MqttNode />

            <ForkConnector targets={[["25%", "#06b6d4"], ["75%", "#8b5cf6"]]} />

            {/* ── CLOUD + AI ── */}
            <LayerLabel>Cloud Intelligence Layer</LayerLabel>
            <div className="grid grid-cols-2 gap-3">
                <CloudNode
                    color="#06b6d4" img={imgCloud} label="☁ DATABASE / TIMESERIES"
                    valueLine={records.toLocaleString()} subLine="records • +1 every 5s"
                    badges={[{ dot: "#22c55e", text: "WRITE", delay: 0 }, { dot: "#3b82f6", text: "READ", delay: 0.4 }]}
                />
                <CloudNode
                    color="#8b5cf6" img={imgAi} label="◈ AI ENGINE"
                    valueLine="FORECASTING" subLine="LSTM • AQI Prediction"
                    badges={[{ dot: "#8b5cf6", text: "INFERENCE", delay: 0 }, { dot: "#f59e0b", text: "MODEL", delay: 0.7 }]}
                />
            </div>

            <ForkConnector targets={[["17%", "#22c55e"], ["50%", "#f59e0b"], ["83%", "#ef4444"]]} />

            {/* ── VISUALIZATION ── */}
            <LayerLabel>Visualization Layer</LayerLabel>
            <div className="grid grid-cols-3 gap-3">
                {VIZ_NODES.map((n) => <VizNode key={n.label} {...n} />)}
            </div>

            {/* ── FOOTER ── */}
            <div className="mt-4 flex items-center justify-between px-1">
                <span className="text-[8px] text-slate-600 tracking-widest">IIT KGP • DIGITAL TWIN v2.0</span>
                <div className="flex items-center gap-4 text-[8px] text-slate-600">
                    {[["#06b6d4", "sensor data"], ["#f59e0b", "power rail"], ["#8b5cf6", "AI / ML"], ["#3b82f6", "MQTT / WiFi"]].map(([c, l]) => (
                        <div key={l} className="flex items-center gap-1">
                            <div className="w-4 border-t border-dashed" style={{ borderColor: c }} />
                            <span>{l}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
