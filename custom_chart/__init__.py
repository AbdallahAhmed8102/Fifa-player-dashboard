from dash.development.base_component import Component

__version__ = "1.0.0"

_js_dist = [
    {
        "relative_package_path": "position_chart.js",
        "namespace": "custom_chart",
    }
]


class PositionChart(Component):
    """Custom React heatmap comparing ratings by position."""

    _namespace = "custom_chart"
    _type = "PositionChart"
    _children_props = []
    _js_dist = _js_dist

    def __init__(
        self,
        id=None,
        data=None,
        selectedPosition="All",
        clickData=None,
        **kwargs
    ):
        self._prop_names = [
            "id", "data", "selectedPosition", "clickData"
        ]
        self._valid_wildcard_attributes = []
        self.available_properties = self._prop_names
        self.available_wildcard_properties = []

        super().__init__(
            id=id,
            data=[] if data is None else data,
            selectedPosition=selectedPosition,
            clickData=clickData,
            **kwargs
        )
