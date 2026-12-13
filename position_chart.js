(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // custom_chart/Position_Chart.jsx
  var require_Position_Chart = __commonJS({
    "custom_chart/Position_Chart.jsx"() {
      var React = window.React;
      function PositionChart({
        id,
        data = [],
        selectedPosition = "All",
        setProps
      }) {
        function selectPosition(position) {
          setProps({
            clickData: {
              position,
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
        return /* @__PURE__ */ React.createElement("div", { id, style: { padding: "20px" } }, /* @__PURE__ */ React.createElement("h3", null, "Overall and Potential Ratings by Position"), /* @__PURE__ */ React.createElement("p", null, "Click a row to filter the other charts. Values are averages for the selected age range."), /* @__PURE__ */ React.createElement("button", { onClick: () => selectPosition("All") }, "Show all positions"), data.length === 0 ? /* @__PURE__ */ React.createElement("p", null, "Upload data or adjust the age range.") : /* @__PURE__ */ React.createElement(
          "svg",
          {
            viewBox: `0 0 650 ${height}`,
            style: {
              width: "100%",
              maxWidth: "800px",
              display: "block"
            },
            "aria-label": "Average overall and potential ratings by position"
          },
          /* @__PURE__ */ React.createElement("text", { x: "15", y: "30" }, "Position"),
          columns.map((column, index) => /* @__PURE__ */ React.createElement(
            "text",
            {
              key: column.key,
              x: 250 + index * 200,
              y: "30",
              textAnchor: "middle"
            },
            column.label
          )),
          data.map((row, index) => {
            const y = 48 + index * 34;
            const selected = selectedPosition === row.primary_position;
            return /* @__PURE__ */ React.createElement(
              "g",
              {
                key: row.primary_position,
                role: "button",
                tabIndex: 0,
                "aria-label": `Filter to ${row.primary_position}`,
                onClick: () => selectPosition(row.primary_position),
                onKeyDown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectPosition(row.primary_position);
                  }
                },
                style: { cursor: "pointer" }
              },
              /* @__PURE__ */ React.createElement("title", null, `${row.primary_position}: ${row.count} players.
Overall: ${row.overall.toFixed(1)}.
Potential: ${row.potential.toFixed(1)}.
Click to filter.`),
              /* @__PURE__ */ React.createElement(
                "rect",
                {
                  x: "5",
                  y: y - 2,
                  width: "570",
                  height: "34",
                  fill: selected ? "#e5e7eb" : "white",
                  stroke: selected ? "#111827" : "none"
                }
              ),
              /* @__PURE__ */ React.createElement("text", { x: "15", y: y + 21 }, row.primary_position),
              columns.map((column, columnIndex) => /* @__PURE__ */ React.createElement("g", { key: column.key }, /* @__PURE__ */ React.createElement(
                "rect",
                {
                  x: 155 + columnIndex * 200,
                  y,
                  width: "190",
                  height: "30",
                  fill: cellColor(row[column.key])
                }
              ), /* @__PURE__ */ React.createElement(
                "text",
                {
                  x: 250 + columnIndex * 200,
                  y: y + 21,
                  textAnchor: "middle",
                  fill: row[column.key] > 65 ? "white" : "#111827"
                },
                row[column.key].toFixed(1)
              )))
            );
          })
        ), /* @__PURE__ */ React.createElement("p", null, "Color scale: lighter = lower rating; darker = higher rating."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "10px" } }, /* @__PURE__ */ React.createElement("span", null, "0"), /* @__PURE__ */ React.createElement(
          "div",
          {
            style: {
              width: "200px",
              height: "15px",
              background: "linear-gradient(to right, hsl(210,60%,98%), hsl(210,60%,38%))"
            }
          }
        ), /* @__PURE__ */ React.createElement("span", null, "100")));
      }
      window.custom_chart = { PositionChart };
    }
  });
  require_Position_Chart();
})();
