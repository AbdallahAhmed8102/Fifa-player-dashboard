const React = window.React;

function PositionChart({
    id,
    data = [],
    selectedPosition = "All",
    setProps
}) {
    function selectPosition(position) {
        setProps({
            clickData: {
                position: position,
                time: Date.now()
            }
        });
    }

    const columns = [
        { key: "overall", label: "Overall" },
        { key: "potential", label: "Potential" }
    ];

    const height = 85 + data.length * 34;

    function cellColor(value) {
        return `hsl(210, 60%, ${98 - value * 0.6}%)`;
    }

    return (
        <div id={id} style={{ padding: "20px" }}>
            <h3>Overall and Potential Ratings by Position</h3>

            <p>
                Click a row to filter the other charts.
                Values are averages for the selected age range.
            </p>

            <button onClick={() => selectPosition("All")}>
                Show all positions
            </button>

            {data.length === 0 ? (
                <p>Upload data or adjust the age range.</p>
            ) : (
                <svg
                    viewBox={`0 0 650 ${height}`}
                    style={{
                        width: "100%",
                        maxWidth: "800px",
                        display: "block"
                    }}
                    aria-label="Average overall and potential ratings by position"
                >
                    <text x="15" y="30">Position</text>

                    {columns.map((column, index) => (
                        <text
                            key={column.key}
                            x={250 + index * 200}
                            y="30"
                            textAnchor="middle"
                        >
                            {column.label}
                        </text>
                    ))}

                    {data.map((row, index) => {
                        const y = 48 + index * 34;
                        const selected =
                            selectedPosition === row.primary_position;

                        return (
                            <g
                                key={row.primary_position}
                                role="button"
                                tabIndex={0}
                                aria-label={`Filter to ${row.primary_position}`}
                                onClick={() =>
                                    selectPosition(row.primary_position)
                                }
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" ||
                                        event.key === " "
                                    ) {
                                        event.preventDefault();
                                        selectPosition(row.primary_position);
                                    }
                                }}
                                style={{ cursor: "pointer" }}
                            >
                                <title>
                                    {`${row.primary_position}: ${row.count} players.
Overall: ${row.overall.toFixed(1)}.
Potential: ${row.potential.toFixed(1)}.
Click to filter.`}
                                </title>

                                <rect
                                    x="5"
                                    y={y - 2}
                                    width="570"
                                    height="34"
                                    fill={selected ? "#e5e7eb" : "white"}
                                    stroke={selected ? "#111827" : "none"}
                                />

                                <text x="15" y={y + 21}>
                                    {row.primary_position}
                                </text>

                                {columns.map((column, columnIndex) => (
                                    <g key={column.key}>
                                        <rect
                                            x={155 + columnIndex * 200}
                                            y={y}
                                            width="190"
                                            height="30"
                                            fill={cellColor(row[column.key])}
                                        />

                                        <text
                                            x={250 + columnIndex * 200}
                                            y={y + 21}
                                            textAnchor="middle"
                                            fill={
                                                row[column.key] > 65
                                                    ? "white"
                                                    : "#111827"
                                            }
                                        >
                                            {row[column.key].toFixed(1)}
                                        </text>
                                    </g>
                                ))}
                            </g>
                        );
                    })}
                </svg>
            )}

            <p>Color scale: lighter = lower rating; darker = higher rating.</p>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span>0</span>
                <div
                    style={{
                        width: "200px",
                        height: "15px",
                        background:
                            "linear-gradient(to right, hsl(210,60%,98%), hsl(210,60%,38%))"
                    }}
                />
                <span>100</span>
            </div>
        </div>
    );
}

window.custom_chart = { PositionChart };
