# FIFA 20 Player Scouting Dashboard

An interactive Dash dashboard for exploring FIFA 20 player ratings,
values, age, and potential growth.

## Run locally

Install the dependencies:

python -m pip install -r requirements.txt

Start the application:

python app.py

Open http://127.0.0.1:8050 and upload fifa_cleaned.csv.

## Features

- CSV upload
- Position and age filters
- Three Plotly charts
- Custom React/SVG position heatmap
- Clicking a heatmap row filters the other charts

## Custom component

The compiled position_chart.js file is included.
To rebuild it after editing Position_Chart.jsx:

cd custom_chart
npm ci
npx esbuild Position_Chart.jsx --bundle --outfile=position_chart.js

## Data

Source: Stefano Leone, FIFA 20 Complete Player Dataset, Kaggle.
https://www.kaggle.com/datasets/stefanoleone992/fifa-20-complete-player-dataset

Listed license: CC0 Public Domain.
Ratings and values represent FIFA 20 game data.