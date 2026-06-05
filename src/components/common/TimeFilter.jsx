function TimeFilter() {
    const ranges = [
        "1H",
        "6H",
        "24H",
        "7D",
        "30D",
    ];

    return (
        <div className="flex gap-2">

            {ranges.map((range) => (
                <button
                    key={range}
                    className={
                        range === "1H"
                            ? "btn-accent px-3 py-1"
                            : "px-3 py-1 rounded-lg"
                    }
                    style={{
                        background:
                            range === "1H"
                                ? undefined
                                : "var(--bg-tertiary)",
                    }}
                >
                    {range}
                </button>
            ))}

        </div>
    );
}

export default TimeFilter;