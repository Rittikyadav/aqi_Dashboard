function Grid3({ children, className = "" }) {
    return (
        <div
            className={`grid grid-cols-3 gap-6 ${className}`}
        >
            {children}
        </div>
    );
}

export default Grid3;