from custom_chart import PositionChart
from dash.exceptions import PreventUpdate

import base64
import io

import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from dash import Dash, dcc, html, Input, Output, State


app = Dash(__name__)
server = app.server


app.layout = html.Div(
    [
        html.H1("FIFA 20 Player Scouting Dashboard"),
        html.P("Explore FIFA 20 ratings, player values, and potential growth."),

        dcc.Upload(
            id="upload",
            children=html.Button("Upload FIFA CSV"),
            accept=".csv",
            multiple=False,
        ),

        html.P(id="upload-message"),
        dcc.Store(id="stored-data"),

        html.Label("Primary position"),
        dcc.Dropdown(
            id="position",
            options=[],
            value="All",
            clearable=False,
        ),

        html.Br(),
        html.Label("Age range"),
        dcc.RangeSlider(
            id="age-range",
            min=15,
            max=45,
            value=[15, 45],
            marks={age: str(age) for age in range(15, 46, 5)},
            tooltip={"placement": "bottom", "always_visible": True},
        ),

        html.P(id="player-count"),

        dcc.Graph(id="rating-chart"),
        dcc.Graph(id="value-chart"),
        dcc.Graph(id="growth-chart"),

        PositionChart(id="position-chart"),
    ],
    style={
        "maxWidth": "1100px",
        "margin": "auto",
        "padding": "25px",
        "fontFamily": "Arial",
    },
)


@app.callback(
    Output("stored-data", "data"),
    Output("upload-message", "children"),
    Output("position", "options"),
    Output("position", "value"),
    Output("age-range", "min"),
    Output("age-range", "max"),
    Output("age-range", "value"),
    Output("age-range", "marks"),
    Input("upload", "contents"),
    State("upload", "filename"),
    prevent_initial_call=True,
)
def load_file(contents, filename):
    try:
        encoded = contents.split(",", 1)[1]
        decoded = base64.b64decode(encoded)

        players = pd.read_csv(io.BytesIO(decoded))

        required = [
            "short_name",
            "age",
            "overall",
            "potential",
            "value_eur",
            "primary_position",
        ]

        missing = [
            column for column in required
            if column not in players.columns
        ]

        if missing:
            raise ValueError("Missing columns: " + ", ".join(missing))

        numerical = ["age", "overall", "potential", "value_eur"]

        for column in numerical:
            players[column] = pd.to_numeric(
                players[column], errors="coerce"
            )

        players = players.dropna(subset=required).copy()

        if players.empty:
            raise ValueError("The file has no usable player records.")

        players["potential_growth"] = (
            players["potential"] - players["overall"]
        )

        positions = sorted(
            players["primary_position"].astype(str).unique()
        )

        options = [
            {"label": "All positions", "value": "All"}
        ] + [
            {"label": position, "value": position}
            for position in positions
        ]

        minimum = int(players["age"].min())
        maximum = int(players["age"].max())

        marks = {
            age: str(age)
            for age in range(minimum, maximum + 1, 5)
        }
        marks[maximum] = str(maximum)

        message = (
            f"Loaded {filename}: {len(players):,} usable player records."
        )

        return (
            players.to_dict("records"),
            message,
            options,
            "All",
            minimum,
            maximum,
            [minimum, maximum],
            marks,
        )

    except Exception as error:
        return (
            None,
            f"Upload failed: {error}",
            [{"label": "All positions", "value": "All"}],
            "All",
            15,
            45,
            [15, 45],
            {15: "15", 30: "30", 45: "45"},
        )


@app.callback(
    Output("rating-chart", "figure"),
    Output("value-chart", "figure"),
    Output("growth-chart", "figure"),
    Output("player-count", "children"),
    Input("stored-data", "data"),
    Input("position", "value"),
    Input("age-range", "value"),
)
def update_charts(data, position, ages):
    if not data:
        empty = go.Figure()
        empty.update_layout(
            title="Upload fifa_cleaned.csv to begin",
            template="plotly_white",
        )
        return empty, empty, empty, ""

    players = pd.DataFrame(data)

    if position != "All":
        players = players[
            players["primary_position"] == position
        ]

    players = players[
        players["age"].between(ages[0], ages[1])
    ]

    if players.empty:
        empty = go.Figure()
        empty.update_layout(
            title="No players match these filters",
            template="plotly_white",
        )
        return empty, empty, empty, "Players shown: 0"

    rating = px.histogram(
        players,
        x="overall",
        title="Overall Rating Distribution",
        labels={"overall": "Overall Rating"},
        template="plotly_white",
    )
    rating.update_traces(
        xbins={"start": 0, "end": 100, "size": 5}
    )
    rating.update_layout(yaxis_title="Number of Players")

    value = px.scatter(
        players,
        x="overall",
        y="value_eur",
        hover_name="short_name",
        hover_data=["age", "primary_position"],
        title="Player Rating and FIFA Value",
        labels={
            "overall": "Overall Rating",
            "value_eur": "FIFA Player Value (€)",
        },
        template="plotly_white",
    )
    value.update_traces(marker={"size": 5, "opacity": 0.5})

    averages = (
        players.groupby("age")["potential_growth"]
        .mean()
        .reset_index()
    )

    growth = px.line(
        averages,
        x="age",
        y="potential_growth",
        markers=True,
        title="Average Potential Growth by Age",
        labels={
            "age": "Age",
            "potential_growth": "Average Rating Gap",
        },
        template="plotly_white",
    )

    return (
        rating,
        value,
        growth,
        f"Players shown: {len(players):,}",
    )
@app.callback(
    Output("position-chart", "data"),
    Output("position-chart", "selectedPosition"),
    Input("stored-data", "data"),
    Input("age-range", "value"),
    Input("position", "value"),
)
def update_position_chart(data, ages, position):
    if not data:
        return [], "All"

    players = pd.DataFrame(data)

    players = players[
        players["age"].between(ages[0], ages[1])
    ]

    summary = (
        players.groupby("primary_position")
        .agg(
            overall=("overall", "mean"),
            potential=("potential", "mean"),
            count=("short_name", "size"),
        )
        .reset_index()
    )

    return summary.to_dict("records"), position


@app.callback(
    Output("position", "value", allow_duplicate=True),
    Input("position-chart", "clickData"),
    prevent_initial_call=True,
)
def select_chart_position(click_data):
    if not click_data:
        raise PreventUpdate

    return click_data["position"]

if __name__ == "__main__":
    app.run(debug=True)