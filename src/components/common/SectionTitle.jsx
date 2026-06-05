function SectionTitle({ title }) {
    return (
        <h2
            className="text-xl font-semibold mb-4"
            style={{
                color: "var(--text-primary)",
            }}
        >
            {title}
        </h2>
    );
}

export default SectionTitle;