---
title: MTA Congestion Pricing Analysis
summary: A team hackathon dashboard on the first months of NYC congestion pricing, with a Folium map of the toll zone's entry points, traffic and weather charts, and AI agents that answer questions about 870,000+ toll records.
tags: [Polars, Geospatial, Folium, Streamlit]
order: 3
repo: https://github.com/thompgt/nyc-congestion-visualizer
cover: /images/projects/mta-yellow-cab-1973.jpg
coverCredit:
  text: 'Card photo: a yellow cab takes on a fare and blocks traffic in Midtown Manhattan, 1973, by Dan McCoy for the EPA, public domain'
  url: https://commons.wikimedia.org/wiki/File:TAKING_ON_A_FARE,_CAB_BLOCKS_TRAFFIC_IN_MIDTOWN_MANHATTAN_-_NARA_-_549873.jpg
highlights:
  - Built in a five-person team at the **Point72 / Cubist** hackathon in April 2025, where I owned the **front end** and much of the **data visualization**.
  - 'Developed the **Streamlit** dashboard: a styled MTA header, sidebar navigation, a visualization picker and map style controls, later folded into the team''s eight-page app for exploring the data, maps, time series and clusters.'
  - Mapped the Congestion Relief Zone's entry points (bridges, tunnels and avenues) with **Folium**, on satellite, light, dark or street tiles, where each marker's popup carries a time-series chart of that crossing's traffic, aggregated with **Polars** from 870,000+ toll records.
  - 'Visualized who enters the zone and when: entries by hour for cars, trucks, motorcycles and taxis, and the peak versus overnight share of each vehicle class, with **Seaborn** and **Matplotlib**.'
  - 'Joined daily entries with historical weather from **WeatherAPI** and plotted them in an interactive **Plotly** 3D scatter of temperature, precipitation and traffic, plus a chart of the average daily traffic shape for each **K-means** cluster of days.'
  - 'Integrated the dashboard with the team''s **OpenAI** (GPT-4o mini) agents, which turn plain-English requests into data filters, generate Plotly charts, and answer questions about the toll records, with chat history across turns.'
stack:
  - { name: Python, color: '#3776AB', logo: python }
  - { name: Streamlit, color: '#FF4B4B', logo: streamlit }
  - { name: Polars, color: '#CD792C', logo: polars }
  - { name: pandas, color: '#150458', logo: pandas }
  - { name: Folium, color: '#199900', logo: leaflet }
  - { name: Plotly, color: '#3F4F75', logo: plotly }
  - { name: Seaborn, color: '#4C72B0' }
  - { name: Matplotlib, color: '#11557C' }
  - { name: scikit-learn, color: '#F7931E', logo: scikitlearn }
  - { name: OpenAI, color: '#412991' }
  - { name: WeatherAPI, color: '#1E88E5' }
stackLayers:
  - { layer: Data, tools: 'MTA Congestion Relief Zone vehicle entries (870,000+ rows, January 2025 onward), daily history from WeatherAPI' }
  - { layer: Processing, tools: 'Polars for loading and aggregation, pandas for joins and reshaping' }
  - { layer: Geospatial, tools: 'Folium maps through streamlit-folium, with satellite, light, dark and street tile styles and chart popups for each entry point' }
  - { layer: Visualization, tools: 'Plotly (3D scatter, line charts), Seaborn and Matplotlib (distributions, proportions)' }
  - { layer: Modelling, tools: 'scikit-learn: StandardScaler, PCA and K-means day-pattern clusters, linear regression of traffic on weather' }
  - { layer: AI agents, tools: 'OpenAI GPT-4o mini agents for data filters, Plotly chart generation and Q&A, with chat history' }
  - { layer: Front end, tools: 'Streamlit multi-page app with sidebar navigation, custom styling and an agent mode switch' }
---

New York started charging drivers to enter Manhattan below 60th Street on January 5, 2025, the first congestion pricing scheme in the United States, and the MTA publishes every vehicle entry into the zone. Over a weekend hackathon run by Point72 and Cubist, our team of five turned that data into an interactive dashboard for seeing what changed. I built the front end and much of the visualization: a map of the zone's entry points where each crossing shows its own traffic over time, charts of which vehicles come in and when, and a comparison of daily traffic against the weather. The dashboard also connects to AI agents my teammates built, so you can filter the data, draw a new chart, or ask a question in plain English instead of writing code.
