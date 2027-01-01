<div align="center">

# 📊 Home Assistant - Statistics Graph Chart Card

**One Home Assistant card for all your charts.**<br>
Lines, bars, gauges, heatmaps and more, with the live values on top. Set everything up in the VISUAL EDITOR or in YAML.

**⭐ Support**<br>
If you like the card, give it a ⭐ on GitHub or buy me a coffee. <a href="https://www.buymeacoffee.com/cataseven" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="30"></a>

[![GitHub Release](https://img.shields.io/github/release/cataseven/Statistics-Graph-Chart-Card.svg)](https://github.com/cataseven/Statistics-Graph-Chart-Card/releases)
[![HACS](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)
![Downloads](https://img.shields.io/github/downloads/cataseven/Statistics-Graph-Chart-Card/total?color=41BDF5&label=downloads)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.1.0%2B-41BDF5.svg)

**📖 Every feature in detail: [Wiki](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki)**<br>
[Features](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/Features) · [Chart modes](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/Chart-Modes) · [Examples](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/Examples) · [Option index](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/Option-Index) · [Troubleshooting and FAQ](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/Troubleshooting-and-FAQ)

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/hero.png" alt="A card with room temperature, outdoor temperature and the heating times" width="620">

</div>

- **History and live values together.** The current state of every entity stands above its chart.
- **Days or years.** Recent data comes from Home Assistant's detailed history, long periods from its long-term statistics. The card picks the source itself.
- **Made for touch and mouse.** Zoom, scroll, a date picker, tooltips, and cards that move together.
- **No YAML needed.** Every common option is in the visual editor, in 16 languages. There are no other cards or libraries to install.

This page lists every option with a short description, examples and pictures. The [wiki](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki) explains each feature step by step.

## See it in action

Click a picture to see it larger.

| | | |
|:---:|:---:|:---:|
| <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/add2.gif" alt="Add the card: Search for it in the card picker." width="260"><br>[**Add the card**](#your-first-card)<br>Search for it in the card picker. | <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/duplicate.gif" alt="Set it up in the editor: Choose an entity; the preview follows." width="260"><br>[**Set it up in the editor**](#your-first-card)<br>Choose an entity; the preview follows. | <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/brush.gif" alt="Zoom: Drag over the part you want to see." width="260"><br>[**Zoom**](#zoom-and-scroll)<br>Drag over the part you want to see. |
| <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/scroll.gif" alt="Scroll: Show some hours, scroll through the rest." width="260"><br>[**Scroll**](#zoom-and-scroll)<br>Show some hours, scroll through the rest. | <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/scroll2.gif" alt="Turn on scrolling: Set the visible window in the editor." width="260"><br>[**Turn on scrolling**](#zoom-and-scroll)<br>Set the visible window in the editor. | <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/temp.gif" alt="Hide and show: Click a name in the legend." width="260"><br>[**Hide and show**](#legend-and-names)<br>Click a name in the legend. |
| <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/Datepicker.gif" alt="Date picker: Browse by day, week, month and year." width="260"><br>[**Date picker**](#date-picker)<br>Browse by day, week, month and year. | <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/picker.gif" alt="Energy dashboard: Follow its date picker." width="260"><br>[**Energy dashboard**](#date-picker)<br>Follow its date picker. | <img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/sync.gif" alt="Cards together: The same moment on every card." width="260"><br>[**Cards together**](#cards-that-work-together)<br>The same moment on every card. |

## Contents

| Section | What is in it |
|---|---|
| [**Install**](#install) | With HACS or by hand |
| [**Chart types**](#chart-types) | [Timeline: lines](#timeline-lines) · [Timeline: bars](#timeline-bars) · [Candlesticks](#candlesticks) · [State strips](#state-strips) · [State Timeline](#state-timeline) · [Gauge](#gauge) · [Pie](#pie) · [Ranking](#ranking) · [Heatmap](#heatmap) · [Calendar](#calendar) · [Scatter](#scatter) · [Radial Bar](#radial-bar) · [Polar Area](#polar-area) · [Radar](#radar) · [Box Plot](#box-plot) · [Waterfall](#waterfall) · [Histogram](#histogram) · [Sparkline](#sparkline) · [Controller](#controller) |
| [**Your first card**](#your-first-card) | [Five settings that shape every chart](#five-settings-that-shape-every-chart) |
| [**How a card is built**](#how-a-card-is-built) | Card options, entity options, blocks |
| [**Find it by goal**](#find-it-by-goal) | From what you want to the right section |
| [**Card options**](#card-options) | [Period](#period) · [Detail and data](#detail-and-data) · [Size and layout](#size-and-layout) · [Title and battery](#title-and-battery) · [Look of the card](#look-of-the-card) · [Stacking](#stacking) · [Axes and limits](#axes-and-limits) · [Dates and the now line](#dates-and-the-now-line) · [Grid](#grid) · [Legend and names](#legend-and-names) · [Tooltip and pins](#tooltip-and-pins) · [Buttons on the card](#buttons-on-the-card) · [Date picker](#date-picker) · [Zoom and scroll](#zoom-and-scroll) · [Cards that work together](#cards-that-work-together) · [Lines and marks on the chart](#lines-and-marks-on-the-chart) |
| [**Entity options**](#entity-options) | [Which data](#which-data) · [Which number](#which-number) · [Lines, bars and fills](#lines-bars-and-fills) · [Colors](#colors) · [Values on the chart](#values-on-the-chart) · [Live value above the chart](#live-value-above-the-chart) · [Show, hide and list](#show-hide-and-list) · [Axis, stack and page](#axis-stack-and-page) · [Compare and forecast](#compare-and-forecast) · [Calculate](#calculate) · [Prices and lists from attributes](#prices-and-lists-from-attributes) · [Gaps and states](#gaps-and-states) |
| [**Reference**](#reference) | [Aggregation](#aggregation) · [Axis limits](#axis-limits) · [Date formats](#date-formats) · [Tap actions](#tap-actions) · [Templates](#templates) |
| [**Common questions**](#common-questions) | The first obstacles and their solutions |
| [**Help and support**](#help-and-support) | Wiki, discussions, issues |

## Install

**With HACS (recommended)**

1. Open **HACS** and search for **Statistics Graph Chart Card**.
2. Open it and press **Download**.
3. Reload your browser with **Ctrl + F5** (on a phone, close and reopen the app).

<details>
<summary><b>Without HACS</b></summary>

1. Download `statistics-graph-chart-card.js` and `translations.js` from the [latest release](https://github.com/cataseven/Statistics-Graph-Chart-Card/releases/latest).
2. Copy both files to `/config/www/`. They must stay in the same folder: without `translations.js` the card works in English only.
3. Go to **Settings → Dashboards → ⋮ → Resources** and add the card file. `translations.js` needs no entry.

```yaml
url: /local/statistics-graph-chart-card.js
type: module
```

4. Reload your browser with **Ctrl + F5**.

</details>

## Chart types

Choose the picture that answers your question. Below the gallery you find each type with an example to copy: replace the entity names with your own. If you have never made a card in Home Assistant, start with [Your first card](#your-first-card).

| | | |
|:---:|:---:|:---:|
| <a href="#timeline-lines"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/line.png" alt="Timeline: lines" width="260"></a><br>[**Timeline: lines**](#timeline-lines)<br>How did it change? | <a href="#timeline-bars"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/bars.png" alt="Timeline: bars" width="260"></a><br>[**Timeline: bars**](#timeline-bars)<br>How much per day? | <a href="#candlesticks"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/candle.png" alt="Candlesticks" width="260"></a><br>[**Candlesticks**](#candlesticks)<br>Open, close and peak? |
| <a href="#state-strips"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/strip.png" alt="State strips" width="260"></a><br>[**State strips**](#state-strips)<br>Why did it change? | <a href="#state-timeline"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/states.png" alt="State Timeline" width="260"></a><br>[**State Timeline**](#state-timeline)<br>When was it on? | <a href="#gauge"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/gauge.png" alt="Gauge" width="260"></a><br>[**Gauge**](#gauge)<br>Where does it stand now? |
| <a href="#pie"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/pie.png" alt="Pie" width="260"></a><br>[**Pie**](#pie)<br>Who has which share? | <a href="#ranking"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/ranking.png" alt="Ranking" width="260"></a><br>[**Ranking**](#ranking)<br>Who is first? | <a href="#heatmap"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/heatmap.png" alt="Heatmap" width="260"></a><br>[**Heatmap**](#heatmap)<br>At which hours is it high? |
| <a href="#calendar"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/calendar.png" alt="Calendar" width="260"></a><br>[**Calendar**](#calendar)<br>Which days stand out? | <a href="#scatter"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/scatter.png" alt="Scatter" width="260"></a><br>[**Scatter**](#scatter)<br>Does one depend on the other? | <a href="#radial-bar"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/radialbar.png" alt="Radial Bar" width="260"></a><br>[**Radial Bar**](#radial-bar)<br>How close to the goal? |
| <a href="#polar-area"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/polararea.png" alt="Polar Area" width="260"></a><br>[**Polar Area**](#polar-area)<br>Who is larger? | <a href="#radar"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/radar.png" alt="Radar" width="260"></a><br>[**Radar**](#radar)<br>Which profile? | <a href="#box-plot"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/box.png" alt="Box Plot" width="260"></a><br>[**Box Plot**](#box-plot)<br>How much did it vary? |
| <a href="#waterfall"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/waterfall.png" alt="Waterfall" width="260"></a><br>[**Waterfall**](#waterfall)<br>What adds up to the total? | <a href="#histogram"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/histogram.png" alt="Histogram" width="260"></a><br>[**Histogram**](#histogram)<br>Which values are common? | <a href="#sparkline"><img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/sparkline.png" alt="Sparkline" width="260"></a><br>[**Sparkline**](#sparkline)<br>Just the trend |

- **In the editor:** Chart Settings → **Chart Mode**.
- **In YAML:** `chart_mode: gauge` on the card. Without it you get a *Timeline*. Lines, bars, candlesticks and state strips are all Timeline charts; you choose between them for each entity with `graph_type`.

| Option | Values | Default | What it does |
|---|---|---|---|
| `chart_mode` | `timeline`, `state_timeline`, `gauge`, `pie`, `ranking`, `heatmap`, `calendar`, `scatter`, `radialbar`, `polararea`, `radar`, `box`, `waterfall`, `histogram`, `controller` | `timeline` | The chart type. |

### Timeline: lines

*How did it change?* The default. Several entities share one chart.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/line.png" alt="Two temperatures as lines" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Temperatures
hours_to_show: 48
points_per_hour: 4
show_legend: true
entities:
  - entity: sensor.living_room_temperature
    name: Living room
    color: "#ff9800"
  - entity: sensor.outdoor_temperature
    name: Outdoor
    color: "#03a9f4"
```

`graph_type: step` draws steps instead of slopes, for values that jump, such as a target temperature. More looks: [Lines, bars and fills](#lines-bars-and-fills).

### Timeline: bars

*How much per hour, day or month?* For meters that only count up, `aggregate_func: change` shows what was used instead of the meter reading.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/bars.png" alt="Energy use per day as bars" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Energy per day
hours_to_show: 720            # 30 days
group_by: date                # one bar per day
lower_bound: 0                # bars start at zero
entities:
  - entity: sensor.energy_total
    name: Energy
    color: "#26a69a"
    graph_type: bar
    aggregate_func: change    # what was used, not the meter reading
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `bar_spacing` | pixels | `4` | Gap between the bars. |
| `bar_corner_radius` | pixels | automatic | Roundness of the bars. `0` gives square corners. |
| `bar_max_width` | pixels | as wide as the time between the values | Widest a bar may be. A bar gets narrower around its own time, the X axis stays the same. For sensors with only a few values a day. |
| `period_bars` | `true`, `false` | `true` | Bars fill their whole hour, day or week. `false` centers them on its start. |
| `period_highlight` | `true`, `false` | `false` | Shade the hour, day or month under the pointer. |
| `period_highlight_color` | color | – | Color of that shade. |

Bars on top of each other: [Stacking](#stacking).

### Candlesticks

*Where did each period open, close and peak?* Known from stock charts, useful for prices.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/candle.png" alt="A price as candlesticks, one per hour" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Price per hour
hours_to_show: 36
group_by: hour
entities:
  - entity: sensor.gas_price
    name: Gas price
    graph_type: candlestick
```

### State strips

*Why did it change?* A colored band under the chart shows when a device was on.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/strip.png" alt="A temperature line with bands for the heating and a window below" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Living room
height: 180
state_strip_titles: true
entities:
  - entity: sensor.living_room_temperature
    name: Temperature
    color: "#ff9800"
  - entity: binary_sensor.heating
    name: Heating
    graph_type: state_strip
    state_map:
      - value: "off"
        label: Off
        color: "#424242"
      - value: "on"
        label: Heating
        color: "#e53935"
  - entity: binary_sensor.window
    name: Window
    graph_type: state_strip
    state_map:
      - value: "off"
        label: Closed
        color: "#424242"
      - value: "on"
        label: Open
        color: "#1e88e5"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `state_strip_height` | `6`–`60` pixels | `16` | Height of a strip. |
| `state_strip_labels` | `true`, `false` | `true` | Write the state into the strip. |
| `state_strip_titles` | `true`, `false` | `false` | Write the name of the entity to its strip. |
| `state_strip_title_font_size` | pixels | `10` | Font size of that name. |
| `state_strip_title_position` | `above`, `left` | `above` | Name above the strip or beside it. |

### State Timeline

*When was it in which state?* One row for each entity, for everything that has words instead of numbers.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/states.png" alt="One row of states for the washing machine and the heating" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: state_timeline
card_header: Devices
entities:
  - entity: sensor.washing_machine
    name: Washer
    state_map:
      - value: "idle"
        label: Idle
        color: "#424242"
      - value: "washing"
        label: Washing
        color: "#1e88e5"
      - value: "spinning"
        label: Spinning
        color: "#8e24aa"
  - entity: binary_sensor.heating
    name: Heating
    state_map:
      - value: "off"
        label: Off
        color: "#424242"
      - value: "on"
        label: Heating
        color: "#e53935"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `state_timeline_show_labels` | `true`, `false` | `true` | Write the state into the bars. |
| `state_timeline_bucket` | `15m`, `1h`, `1d`, `1w` … | – | Cut the rows into equal slices, each in the color of the state that lasted longest. |
| `state_timeline_show_share` | `true`, `false` | `false` | Write the share of the main state at the end of each row, such as *On 73%*. The main state is the entity's `share_state`, else `on`, else the most frequent one. |
| `state_timeline_row_height` | `32`–`160` pixels | automatic | Height of a row. |
| `state_timeline_corner_radius` | pixels | `3` | Roundness of the bars. |
| `state_timeline_label_font_size` | `6`–`40` pixels | `10` / `11` | Font size of states and names. |

Per entity: [`state_map`](#gaps-and-states) for names and colors, `share_state` for the measured state.

### Gauge

*Where does it stand now?* The limits come from `lower_bound` and `upper_bound` of each entity.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/gauge.png" alt="Two gauges with colored ranges" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: gauge
height: 190
gauge_span: 180
gauge_show_minmax: true
entities:
  - entity: sensor.living_room_temperature
    name: Temperature
    show_state: false
    lower_bound: 10
    upper_bound: 30
    color_thresholds:
      enabled: true
      values:
        - value: 10
          color: "#1e88e5"
        - value: 19
          color: "#43a047"
        - value: 25
          color: "#e53935"
  - entity: sensor.living_room_humidity
    name: Humidity
    show_state: false
    color: "#00acc1"
    lower_bound: 0
    upper_bound: 100
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `gauge_span` | `90`–`360` | `270` | Length of the arc in degrees. `180` is a half circle. |
| `gauge_columns` | number | automatic | Gauges in one row. |
| `gauge_show_minmax` | `true`, `false` | `false` | Write the lower and upper limit at the ends of the arc. |
| `gauge_value_position` | `below`, `above` | `below` | Place of the number. |
| `gauge_value_size` | pixels | automatic | Font size of the number. |

On an entity:

| Option | Values | Default | What it does |
|---|---|---|---|
| `needle_color` | color, `threshold` | – | Color of the needle in a Gauge. |

### Pie

*Who has which share?*

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/pie.png" alt="Energy use of four devices as a ring" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: pie
card_header: Energy this week
hours_to_show: 168
height: 220
pie_label_format: percentage
show_legend: true
entities:
  - entity: sensor.heating_energy
    name: Heating
    color: "#ff7043"
    aggregate_func: change
    show_state: false
  - entity: sensor.car_energy
    name: Car
    color: "#42a5f5"
    aggregate_func: change
    show_state: false
  - entity: sensor.washer_energy
    name: Washer
    color: "#66bb6a"
    aggregate_func: change
    show_state: false
  - entity: sensor.fridge_energy
    name: Fridge
    color: "#ab47bc"
    aggregate_func: change
    show_state: false
```

**In 3D**, with a small gap between the slices:

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/pie3d.png" alt="The same shares as a ring in 3D" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: pie
card_header: Energy this week
hours_to_show: 168
height: 240
pie_3d: true                  # depth and perspective
pie_spacing: 3                # gap between the slices
pie_label_format: percentage
show_legend: true
entities:
  - entity: sensor.heating_energy
    name: Heating
    color: "#ff7043"
    aggregate_func: change
    show_state: false
  - entity: sensor.car_energy
    name: Car
    color: "#42a5f5"
    aggregate_func: change
    show_state: false
  - entity: sensor.washer_energy
    name: Washer
    color: "#66bb6a"
    aggregate_func: change
    show_state: false
  - entity: sensor.fridge_energy
    name: Fridge
    color: "#ab47bc"
    aggregate_func: change
    show_state: false
```

**A full pie in 3D**, without the hole and the total in the middle:

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/pie3dfull.png" alt="The same shares as a full pie in 3D" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: pie
card_header: Energy this week
hours_to_show: 168
height: 240
pie_3d: true
pie_style: classic
show_tooltip_total: false     # no total in the middle
pie_label_format: percentage
show_legend: true
entities:
  - entity: sensor.heating_energy
    name: Heating
    color: "#ff7043"
    aggregate_func: change
    show_state: false
  - entity: sensor.car_energy
    name: Car
    color: "#42a5f5"
    aggregate_func: change
    show_state: false
  - entity: sensor.washer_energy
    name: Washer
    color: "#66bb6a"
    aggregate_func: change
    show_state: false
  - entity: sensor.fridge_energy
    name: Fridge
    color: "#ab47bc"
    aggregate_func: change
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `pie_style` | `classic`, `thick`, `donut`, `thin`, `bar` | `donut` | Full circle, rings of three widths, or one horizontal bar. The full circle needs `show_tooltip_total: false`. |
| `pie_spacing` | `0`–`15` | `0` | Gap between the slices. |
| `pie_3d` | `true`, `false` | `false` | Depth and perspective. |
| `pie_label_format` | `value`, `percentage`, `both` | `value` | What stands in the slices. |
| `pie_label_font_size` | pixels | automatic | Font size of these labels. |
| `pie_label_color` | color | – | Color of these labels. |
| `pie_label_outside_color` | color | – | Color of the labels beside very small slices. |
| `pie_center_font_size` | pixels | automatic | Font size of the total in the middle. |
| `pie_center_color` | color | – | Color of the total in the middle. |

### Ranking

*Who is first?*

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/ranking.png" alt="Four devices as horizontal bars, the highest on top" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: ranking
card_header: Largest consumers
hours_to_show: 168
height: 180
entities:
  - entity: sensor.heating_energy
    name: Heating
    color: "#ff7043"
    aggregate_func: change
    show_state: false
  - entity: sensor.car_energy
    name: Car
    color: "#42a5f5"
    aggregate_func: change
    show_state: false
  - entity: sensor.washer_energy
    name: Washer
    color: "#66bb6a"
    aggregate_func: change
    show_state: false
  - entity: sensor.fridge_energy
    name: Fridge
    color: "#ab47bc"
    aggregate_func: change
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `ranking_order` | `value`, `config`, `alphabetic` | `value` | Highest first, in the order of your list, or by name. |
| `ranking_min_value` | number | – | Leave out entities below this value. |
| `ranking_max_value` | number | – | Leave out entities above this value. |
| `chart_align` | `left`, `center`, `right` | `center` | Place of the bars in a Ranking chart. `left` and `right` use 65 % of the width. |

### Heatmap

*At which hours is it high?* One row for each day, one column for each hour. Uses the first entity.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/heatmap.png" alt="Power use by day and hour" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: heatmap
card_header: Power by hour
hours_to_show: 168
height: 230
show_cell_values: false
entities:
  - entity: sensor.house_power
    name: Power
    color: "#ff7043"
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_cell_values` | `true`, `false` | `true` | Write the value into each cell, if the cells are large enough. A heatmap needs a wide card for this. |

### Calendar

*Which days stand out?* One cell for each day, one row for each week. Uses the first entity.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/calendar.png" alt="Electricity price of each day, green for cheap and red for expensive" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: calendar
card_header: Price of each day
hours_to_show: 1440           # 60 days; 8760 is a year
height: 260
entities:
  - entity: sensor.daily_price
    name: Price
    show_state: false
    color_thresholds:
      enabled: true
      transition: hard        # steps instead of a blend
      values:
        - value: 0
          color: "#43a047"
        - value: 24
          color: "#fdd835"
        - value: 30
          color: "#e53935"
```

The colors work like everywhere else, see [Colors](#colors). `show_cell_values: false` hides the numbers. With `graph_start: month` and `show_full_period: true` the whole month stands there, the coming days as empty cells.

### Scatter

*Does one depend on the other?* The first entity is the X axis. Every further entity is drawn over it with its own color and trend line. They share one axis, so they need the same unit.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/scatter.png" alt="Runtime of a heat pump and an auxiliary heater against the outdoor temperature" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: scatter
card_header: Heating and weather
hours_to_show: 2160           # 90 days
group_by: date                # one point per day
height: 220
show_legend: true
entities:
  - entity: sensor.outdoor_temperature
    name: Outdoor
    color: "#90a4ae"
    show_state: false
  - entity: sensor.heat_pump_runtime
    name: Heat pump
    aggregate_func: max
    color: "#ff9800"
    show_state: false
  - entity: sensor.aux_heat_runtime
    name: Auxiliary heat
    aggregate_func: max
    color: "#4caf50"
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `scatter_trend_line` | `true`, `false` | `true` | Draw the dashed trend line through the points. |

### Radial Bar

*How close is each one to its goal?* A ring for each entity, from `lower_bound` to `upper_bound`. `aggregate_func: last` shows the latest value instead of the average.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/radialbar.png" alt="Battery levels as rings" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: radialbar
card_header: Batteries
height: 220
show_legend: true
entities:
  - entity: sensor.phone_battery
    name: Phone
    color: "#42a5f5"
    aggregate_func: last
    lower_bound: 0
    upper_bound: 100
    show_state: false
  - entity: sensor.tablet_battery
    name: Tablet
    color: "#66bb6a"
    aggregate_func: last
    lower_bound: 0
    upper_bound: 100
    show_state: false
  - entity: sensor.car_battery
    name: Car
    color: "#ffa726"
    aggregate_func: last
    lower_bound: 0
    upper_bound: 100
    show_state: false
```

### Polar Area

*Who is larger?* Like a pie, but the length of a slice shows the value.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/polararea.png" alt="Humidity of four rooms as slices of different length" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: polararea
card_header: Humidity by room
height: 220
show_tooltip_total: false     # no total in the middle
show_legend: true
entities:
  - entity: sensor.living_room_humidity
    name: Living room
    color: "#42a5f5"
    show_state: false
  - entity: sensor.bathroom_humidity
    name: Bathroom
    color: "#ab47bc"
    show_state: false
  - entity: sensor.kitchen_humidity
    name: Kitchen
    color: "#66bb6a"
    show_state: false
  - entity: sensor.cellar_humidity
    name: Cellar
    color: "#ffa726"
    show_state: false
```

### Radar

*Which profile does it have?* Needs at least three entities. Every corner runs from 0 to 100; set `lower_bound` and `upper_bound` on entities with another range.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/radar.png" alt="Five rooms as the corners of a radar" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: radar
card_header: Humidity profile
height: 240
entities:
  - entity: sensor.living_room_humidity
    name: Living room
    show_state: false
  - entity: sensor.bathroom_humidity
    name: Bathroom
    show_state: false
  - entity: sensor.kitchen_humidity
    name: Kitchen
    show_state: false
  - entity: sensor.cellar_humidity
    name: Cellar
    show_state: false
  - entity: sensor.bedroom_humidity
    name: Bedroom
    show_state: false
```

### Box Plot

*How much did it vary?* Each box shows the lowest value, the highest value and the middle half of a period.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/box.png" alt="Temperature spread per day as boxes" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: box
card_header: Temperature spread per day
hours_to_show: 168
group_by: date
height: 190
entities:
  - entity: sensor.outdoor_temperature
    name: Outdoor
    color: "#42a5f5"
```

### Waterfall

*What adds up to the total?* Each entity is a step up or down. `invert: true` turns it into a step down.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/waterfall.png" alt="Grid import and solar as steps up, export as a step down, then the total" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: waterfall
card_header: Energy balance
hours_to_show: 168
height: 200
entities:
  - entity: sensor.grid_import
    name: Import
    color: "#ef5350"
    aggregate_func: change
    show_state: false
  - entity: sensor.solar_energy
    name: Solar
    color: "#ffb300"
    aggregate_func: change
    show_state: false
  - entity: sensor.grid_export
    name: Export
    color: "#66bb6a"
    aggregate_func: change
    invert: true
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `waterfall_total` | `true`, `false` | `true` | Add the *Total* bar at the end. |
| `waterfall_label_font_size` | pixels | `10` | Font size of the value at each bar. |

`x_axis_font_size` sets the size of the names under the bars, `y_axis_font_size` the size of the axis numbers.

### Histogram

*Which values are most common?*

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/histogram.png" alt="How often each temperature occurred" width="480">

```yaml
type: custom:statistics-graph-chart-card
chart_mode: histogram
card_header: Outdoor temperatures, last 30 days
hours_to_show: 720
height: 190
entities:
  - entity: sensor.outdoor_temperature
    name: Outdoor
    color: "#26a69a"
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `histogram_bins` | `2`–`80` | automatic | Number of bars. |

### Sparkline

*Just the trend, very small.* A Timeline without title, axes and buttons.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/sparkline.png" alt="Two small lines beside their values" width="480">

```yaml
type: custom:statistics-graph-chart-card
sparkline: true
entities:
  - entity: sensor.living_room_temperature
    name: Living room
    color: "#ff9800"
  - entity: sensor.co2
    name: CO₂
    color: "#66bb6a"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `sparkline` | `true`, `false` | `false` | Tiny charts without title, axes and buttons. Timeline only. |

### Controller

*One control bar for the whole dashboard.* It draws no chart; it drives every card with the same `sync_group`.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/controller.png" alt="A bar with buttons for day, week, month and year" width="480">

```yaml
type: custom:statistics-graph-chart-controller
sync_group: home
card_header: Period
```

It uses the options of the [Date picker](#date-picker) and of [Cards that work together](#cards-that-work-together).

## Your first card

**In the editor:** open a dashboard, press **Edit → Add card**, search for **Statistics Graph Chart Card**, and choose an entity. That is all you need. The preview shows every change you make.

**In YAML:** this is the smallest card. It shows the last 24 hours as a line.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/first.png" alt="The last 24 hours of one sensor as a line" width="480">

```yaml
type: custom:statistics-graph-chart-card
entities:
  - entity: sensor.living_room_temperature
```

### Five settings that shape every chart

Almost everything you see is decided by these five. Learn them first; the rest is fine tuning.

| Setting | The question it answers | Default | Try | In the editor |
|---|---|---|---|---|
| `hours_to_show` | How far back? | `24` | `168` = a week, `720` = a month | Chart Settings → Chart |
| `group_by` | One point or bar for each … what? | `interval` (a fixed step) | `hour`, `date`, `week`, `month` | Chart Settings → Chart |
| `points_per_hour` | How fine is that fixed step? Only used with `group_by: interval`. | `2` | `4`, `12` | Chart Settings → Chart |
| `graph_type` | Line or bar? Set for each entity. | `line` | `bar`, `step` | Entities → Graph |
| `aggregate_func` | Which number does a point show? Set for each entity. | `avg` | `change`, `max`, `min` | Entities → Basic |

> [!TIP]
> **Three kinds of sensors, three kinds of charts**
> - It goes up and down (temperature, power in W): a **line** with `avg`.
> - It only counts up (an energy, gas or water meter): **bars** with `aggregate_func: change` and `group_by: hour`, `date` or `month`.
> - It starts at zero every day (energy today, runtime today): **bars** with `aggregate_func: max` and `group_by: date`.

## How a card is built

Every option belongs to one of three levels. The indentation in the YAML shows which one.

```yaml
type: custom:statistics-graph-chart-card
card_header: Climate            # 1. CARD options: on the left edge
hours_to_show: 48
entities:                       #    the list of your sensors
  - entity: sensor.living_room_temperature
    name: Living room           # 2. ENTITY options: belong to the sensor above
    color: "#ff9800"
    color_thresholds:           # 3. some options open a block of their own
      enabled: true
      values:
        - value: 24
          color: "#e53935"
```

- **Card options** apply to the whole card: the period, the axes, the buttons. → [Card options](#card-options)
- **Entity options** apply to one sensor: its color, its name, bar or line. → [Entity options](#entity-options)
- An option on the wrong level is ignored, without a message. If a setting has no effect, check this first.

**How to read the tables:** *Default* is what you get when you leave the option out. A dash (–) means that nothing is set. In the *Values* column, words in `this style` are written exactly like that.

## Find it by goal

| I want to … | Go to |
|---|---|
| see how much energy I used per day or month | [Timeline: bars](#timeline-bars) |
| compare today with yesterday or this month with last year | [Compare and forecast](#compare-and-forecast) |
| show two sensors with different units | [Axes and limits](#axes-and-limits) |
| change the color with the value | [Colors](#colors) |
| see when a device was on | [State strips](#state-strips), [State Timeline](#state-timeline) |
| show electricity prices of today and tomorrow | [Prices and lists from attributes](#prices-and-lists-from-attributes) |
| turn energy into cost, or calculate with two sensors | [Calculate](#calculate) |
| mark a limit, a target or a time span | [Lines and marks on the chart](#lines-and-marks-on-the-chart) |
| browse by day, week, month and year | [Date picker](#date-picker) |
| control several cards at once | [Cards that work together](#cards-that-work-together) |
| show a sensor that I have deleted | [Which data](#which-data) |
| zoom, scroll, export | [Zoom and scroll](#zoom-and-scroll), [Buttons on the card](#buttons-on-the-card) |

## Card options

These stand on the left edge of the YAML and apply to the whole card.

### Period

*From when to when?* Either a number of hours back from now, or a calendar period.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/period.png" alt="The current week from Monday, with the days still to come" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: This week
graph_start: week             # from the first day of the week
show_full_period: true        # keep the days that are still to come
group_by: 6h
lower_bound: 0
entities:
  - entity: sensor.energy_total
    name: Energy
    color: "#26a69a"
    graph_type: bar
    aggregate_func: change
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `hours_to_show` | number | `24` | How many hours back the chart starts. `0.5` is half an hour, `8760` a year. Ignored when `graph_start` is set, unless its entity holds no time. |
| `graph_start` | `day`, `tomorrow`, `week`, `month`, `year`, entity ID | – | Start at the beginning of a calendar period instead of a number of hours ago, or at the time an entity holds (see below). |
| `graph_span` | `48h`, `2d`, `1w`, `1mo`, `1y` | – | How long the chart runs from `graph_start`. `day` with `2d` and `show_full_period: true` shows today and tomorrow. |
| `show_full_period` | `true`, `false` | `false` | Keep the whole period on the axis, also the part that is still to come. |
| `graph_start_hour` | `0`–`24`, entity ID | – | Hide everything before this hour of each day. |
| `graph_end_hour` | `0`–`24`, entity ID | – | Hide everything after this hour of each day. |
| `year_start_month` | `1`–`12` | – | First month of the year period, for example `7` for a billing year from July. |
| `year_start_day` | `1`–`31` | – | Day on which the year period starts. Goes with `year_start_month`. |
| `time_zone` | `auto`, `local`, `server`, a zone such as `Europe/Berlin` | `auto` | Time zone of the axis, the tooltip and the day limits. |

**Start from a moment you choose.** Give `graph_start` an entity that holds a time, and the chart starts there and grows. An automation, a script or a button on the dashboard can move the start, for example when you begin to cook:

```yaml
type: custom:statistics-graph-chart-card
card_header: Brisket
graph_start: input_datetime.cook_start
auto_scale_points: true       # fine points at first, coarser as the chart grows
entities:
  - entity: sensor.probe_temperature
    name: Probe
```

```yaml
# In an automation or script: start the chart now
action: input_datetime.set_datetime
target:
  entity_id: input_datetime.cook_start
data:
  timestamp: "{{ now().timestamp() }}"
```

- **What works:** an `input_datetime`, an `input_button` (its last press), a timestamp sensor, or an attribute such as `sensor.oven.started_at`. A time without a date means the last time the clock showed it.
- **No time yet:** while the entity is `unknown`, unavailable or still in the future, the chart shows `hours_to_show`.
- **Stop growing:** `graph_span: 12h` ends the chart 12 hours after the start. With `show_full_period: true` the axis covers those 12 hours from the beginning.
- The date picker, the interval buttons and the Energy date sync take over the period as usual.

### Detail and data

*How many points, and from where?*

```yaml
type: custom:statistics-graph-chart-card
hours_to_show: 720
auto_scale_points: true       # hours, days or weeks, whatever fits the period
entities:
  - entity: sensor.outdoor_temperature
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `group_by` | `interval`, `hour`, `2h` … `12h`, `date`, `week`, `month`, `year`, `raw` | `interval` | One point or bar for each of these periods. `interval` uses `points_per_hour`, `raw` shows every recorded value (for more than 24 hours add `data_source: history`). |
| `points_per_hour` | whole number | `2` | Points per hour with `group_by: interval`. `12` is one point every 5 minutes. |
| `auto_scale_points` | `true`, `false` | `false` | Choose the grouping to suit the visible period: half hours for a day, days for a month. |
| `auto_scale_rules` | list | – | Your own limits for `auto_scale_points`: `up_to_hours`, `group_by` and `points_per_hour` for each rule. |
| `data_source` | `auto`, `history`, `statistics` | `auto` | Where the data comes from: detailed history, long-term statistics, or whatever suits the period. |
| `update_interval` | seconds | – | Reload the data at this interval. Empty: the card reacts to changes by itself. `0`: no background refresh. |
| `debug_fetch` | `true`, `false` | `false` | Write every data request to the browser console. For finding problems. |

### Size and layout

| Option | Values | Default | What it does |
|---|---|---|---|
| `height` | pixels, `auto` | `150` | Height of the chart. `auto` fills the space the dashboard gives the card. |
| `state_layout` | `default`, `horizontal` | `default` | Live values below each other or side by side. |
| `align_header` | `left`, `center`, `right` | `left` | Place of the title. |
| `animate_graph` | `true`, `false` | `false` | Draw the chart in with a short animation. |

### Title and battery

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/title.png" alt="A card with an icon, a large title and a battery level" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Greenhouse
card_header_size: 20px
card_header_weight: 600
battery_entity: sensor.greenhouse_battery
entities:
  - entity: sensor.greenhouse_temperature
    name: Temperature
    color: "#66bb6a"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `card_header` | text | – | The title. Empty: no title. |
| `card_header_size` | CSS size | – | Font size of the title, for example `18px`. |
| `card_header_color` | color | – | Color of the title. |
| `card_header_weight` | `normal`, `bold`, `300` … `700` | – | Font weight of the title. |
| `card_header_letter_spacing` | pixels, CSS size | – | Space between the letters of the title. |
| `card_icon` | `mdi:…` | – | Icon beside the title. |
| `card_icon_image` | URL | – | A picture instead of the icon. |
| `card_icon_color` | color, `threshold` | – | Color of the icon. `threshold` follows the first entity's `color_thresholds`. |
| `card_icon_size` | CSS size | – | Size of the icon. |
| `card_icon_position` | `left`, `right` | `left` | Side of the title on which the icon stands. |
| `battery_entity` | entity ID | – | Show a battery icon with the charge level, for battery-powered sensors. |
| `battery_low_threshold` | number, entity ID | `20` | Below this percentage the battery icon turns red. |

### Look of the card

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/style.png" alt="A card with its own background, border and round corners" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Solar power
card_background_color: "#10263b"
card_border_color: "#ffb300"
card_border_width: 2
card_border_radius: 24
card_padding: 20
entities:
  - entity: sensor.solar_power
    name: Solar
    color: "#ffb300"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `card_background_color` | color | – | Background of the card. `rgba(…)` makes it translucent. |
| `card_background_image` | URL, `/local/…` | – | A picture as background. |
| `card_background_blur` | pixels | – | Blur the background picture. The chart stays sharp. |
| `card_padding` | pixels, CSS size | – | Space between the border and the content. |
| `card_border` | `true`, `false` | `true` | Show the border of the card. |
| `card_border_color` | color | – | Color of the border. |
| `card_border_width` | pixels, CSS size | – | Thickness of the border. |
| `card_border_radius` | pixels, CSS size | – | Roundness of the corners. |
| `card_shadow` | `true`, `false` | `true` | Show the shadow of the card. |
| `styles` | CSS text | – | Your own CSS inside the card, without card-mod. See [CSS Styling](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/CSS-Styling). |

### Stacking

*What makes up the total?*

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/stacked.png" alt="Solar and grid energy stacked per day" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Where our energy comes from
hours_to_show: 336
group_by: date
stacked: true
show_legend: true
entities:
  - entity: sensor.solar_energy
    name: Solar
    color: "#ffb300"
    graph_type: bar
    aggregate_func: change
    show_state: false
  - entity: sensor.grid_import
    name: Grid
    color: "#5c6bc0"
    graph_type: bar
    aggregate_func: change
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `stacked` | `true`, `false` | `false` | Stack the entities on top of each other. |

Several stacks side by side: `stack_group` in [Axis, stack and page](#axis-stack-and-page).

### Axes and limits

*Which scale?* An entity with `y_axis: secondary` uses the right axis.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/axes.png" alt="Temperature on the left axis and humidity on the right axis" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Climate
show_y2_axis: true            # show the numbers of the right axis
show_y_axis_label: true       # write the units along the axes
lower_bound: 18               # left axis from 18 to 26
upper_bound: 26
lower_bound_secondary: 0      # right axis from 0 to 100
upper_bound_secondary: 100
y_axis_ticks: 4               # both axes in 4 equal parts
y_axis_round_ticks: false
entities:
  - entity: sensor.living_room_temperature
    name: Temperature
    color: "#ff7043"
  - entity: sensor.living_room_humidity
    name: Humidity
    color: "#00acc1"
    y_axis: secondary         # uses the right axis
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_y_axis` | `true`, `false` | `true` | Show the numbers of the left axis. |
| `show_y2_axis` | `true`, `false` | `false` | Show the numbers of the right axis. Needs an entity with `y_axis: secondary`. |
| `lower_bound` | number, `"~0"`, `"!0"`, entity ID | – | Lower end of the left axis. See [Axis limits](#axis-limits). |
| `upper_bound` | number, `"~100"`, `"!100"`, entity ID | – | Upper end of the left axis. |
| `lower_bound_secondary` | as `lower_bound` | – | Lower end of the right axis. |
| `upper_bound_secondary` | as `upper_bound` | – | Upper end of the right axis. |
| `min_bound_range` | number, entity ID | – | The left axis covers at least this range, so a nearly constant value does not look dramatic. |
| `min_bound_range_secondary` | number, entity ID | – | The same for the right axis. |
| `logarithmic` | `true`, `false` | `false` | Logarithmic axis, for values from very small to very large. |
| `y_axis_ticks` | number | `4` | About how many divisions, for both axes. Exact with `y_axis_round_ticks: false`. |
| `y2_axis_ticks` | number | as the left axis | Divisions of the right axis, if they should differ from the left one. The grid lines stay with the left axis. |
| `y_axis_round_ticks` | `true`, `false` | `true` | Only round numbers on the left axis; the right axis puts its numbers at the same heights, unless `y2_axis_ticks` is set. `false` divides both ranges evenly. |
| `y_axis_decimals` | number | automatic | Decimals of the axis numbers. |
| `y_axis_number_format` | `system`, `comma`, `dot` | `system` | `1.234,56` or `1,234.56`. `system` follows Home Assistant. |
| `y_axis_format` | `h:mm`, `h:mm:ss`, `mm:ss`, `d h:mm`, `"{…}"` | – | Show values as a duration or with your own formula, such as `"{fixed(value/1000,1)} kW"`. |
| `y2_axis_format` | as `y_axis_format` | – | The same for the right axis. |
| `duration_unit` | `s`, `ms`, `min`, `h` | `s` | Unit of the sensor when a duration format is used. |
| `show_y_axis_label` | `true`, `false` | `false` | Write the unit along the axes. |
| `y_axis_label` | text | – | Your own text there for the left axis. |
| `y2_axis_label` | text | – | Your own text there for the right axis. |
| `show_y_ticks` | `true`, `false` | `false` | Small marks beside the axis numbers. |
| `y_axis_font_size` | pixels | `10` | Font size of the axis numbers. |
| `y_axis_font_opacity` | `0`–`1` | `1` | Strength of the axis numbers. |
| `y_axis_color` | color | – | Color of the axis numbers. |

### Dates and the now line

```yaml
datetime_format: DD MMM HH:mm   # tooltip: 24 Jan 14:35
x_axis_datetime_format: ddd     # axis only: Mon, Tue, Wed …
x_axis_interval: 1d             # one label per day
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_x_axis` | `true`, `false` | `true` | Show the times below the chart. |
| `datetime_format` | `system`, a [date format](#date-formats) | `system` | Format of dates and times on the axis and in the tooltip. |
| `x_axis_datetime_format` | `system`, a [date format](#date-formats) | – | A different format for the axis only. |
| `x_axis_interval` | `1h` … `12h`, `1d`, `2d`, `7d`, `1w`, `2w`, `1M`, `3M` | automatic | Distance between the time labels. |
| `show_x_ticks` | `true`, `false` | `false` | Small marks above the time labels. |
| `x_axis_font_size` | pixels | `10` | Font size of the time labels. |
| `x_axis_font_opacity` | `0`–`1` | `1` | Strength of the time labels. |
| `x_axis_color` | color | – | Color of the time labels. |
| `x_axis_date_color` | color | – | Color of the date labels at midnight. |
| `show_now_line` | `true`, `false` | `true` | Mark the current time with a line when the chart runs on past now. |
| `now_line_color` | color | – | Color of the now line. |
| `now_line_style` | `solid`, `dashed`, `dotted`, `long-dash` | – | Pattern of the now line. |
| `now_line_width` | pixels | – | Thickness of the now line. |
| `now_line_opacity` | `0`–`1` | – | Strength of the now line. |
| `language` | `auto`, a code such as `de` | `auto` | Language of the card's own words. `auto` follows the user's profile. |

### Grid

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/grid.png" alt="A chart with solid horizontal lines and no vertical ones" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: CO₂
axis_style: native            # labels like Home Assistant's own charts
x_grid_opacity: 0
y_grid_style: solid
entities:
  - entity: sensor.co2
    name: CO₂
    color: "#66bb6a"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `axis_style` | `subtle`, `native` | `subtle` | `native` draws labels and grid like Home Assistant's own charts. |
| `show_grid` | `true`, `false` | `true` | Show the grid lines. |
| `x_grid_style` | `solid`, `dashed`, `dotted`, `long-dash` | `dashed` | Pattern of the vertical lines. |
| `x_grid_width` | pixels | `1` | Thickness of the vertical lines. |
| `x_grid_color` | color | – | Color of the vertical lines. |
| `x_grid_opacity` | `0`–`1` | `0.15` | Strength of the vertical lines. |
| `y_grid_style` | `solid`, `dashed`, `dotted`, `long-dash` | `dashed` | Pattern of the horizontal lines. |
| `y_grid_width` | pixels | `1` | Thickness of the horizontal lines. |
| `y_grid_color` | color | – | Color of the horizontal lines. |
| `y_grid_opacity` | `0`–`1` | `0.15` | Strength of the horizontal lines. |

### Legend and names

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/legend.png" alt="Three rooms with a legend below the chart" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Rooms
show_legend: true
legend_click_mode: 2          # a click shows only that room
entities:
  - entity: sensor.living_room_temperature
    name: Living room
    color: "#ff9800"
    show_fill: false
    show_state: false
  - entity: sensor.bedroom_temperature
    name: Bedroom
    color: "#42a5f5"
    show_fill: false
    show_state: false
  - entity: sensor.kitchen_temperature
    name: Kitchen
    color: "#66bb6a"
    show_fill: false
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_legend` | `true`, `false` | `false` | Show the names below the chart. A click hides or shows an entity. |
| `legend_position` | `left`, `center`, `right` | `center` | Place of the legend. |
| `legend_click_mode` | `1`, `2` | `1` | A click hides that entity (`1`) or shows only that entity (`2`). |
| `auto_hide_entities` | `true`, `false` | `false` | Start with all entities hidden; the reader chooses in the legend. |
| `auto_hide_threshold` | `"<10"`, `">10"`, `"=0"`, `"-5< >5"` | – | With `auto_hide_entities`: hide only entities whose values all match. |
| `auto_hide_from_legend` | `true`, `false` | `false` | Leave such entities out of the legend too. |
| `include_area_names` | `true`, `false` | `false` | Add the area to the name: *Temperature · Kitchen*. Not for entities with their own `name`. |
| `use_only_area_name` | `true`, `false` | `false` | Show only the area as the name. Not for entities with their own `name`. |
| `include_attribute_name` | `true`, `false` | `false` | Add the attribute to the name of entities that show one. Not for entities with their own `name`. |
| `use_only_attribute_name` | `true`, `false` | `false` | Show only the attribute as the name, for entities that show one. Not for entities with their own `name`. |

### Tooltip and pins

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/tooltip.png" alt="The tooltip with the values under the pointer" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Power
height: 180
tooltip_order: descending     # highest value on top
entities:
  - entity: sensor.house_power
    name: House
    color: "#ef5350"
    show_state: false
  - entity: sensor.solar_power
    name: Solar
    color: "#ffb300"
    show_state: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_tooltip` | `true`, `false` | `true` | Show the values under the pointer. |
| `show_tooltip_total` | `true`, `false` | `true` | Add a *Total* row. In Pie and Polar Area: the total in the middle. |
| `tooltip_stacked_total` | `true`, `false` | `true` | A total for each stack group. |
| `tooltip_order` | `default`, `reverse`, `alphabetic`, `descending`, `ascending` | `default` | Order of the rows in the tooltip. `descending` puts the highest value on top. |
| `tooltip_match_axis` | `true`, `false` | `false` | Write the date in the tooltip like on the axis. |
| `crosshair` | `true`, `false` | `false` | A click pins the tooltip in place. |
| `crosshair_pins` | `1`, `2` | `1` | With `2` pins the tooltip compares two moments. |
| `crosshair_delta` | `true`, `false` | `true` | Show the difference between the two pins. |
| `crosshair_legend` | `true`, `false` | `false` | Repeat the pinned values in the legend. |

### Buttons on the card

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/buttons.png" alt="Buttons for the period above the chart" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Outdoor
show_interval_picker: true
interval_options:
  - 8H
  - 12H
  - 24H
  - 7D
  - 30D
default_interval: 24H
show_export: true             # save as picture or CSV
fullscreen_button: true
entities:
  - entity: sensor.outdoor_temperature
    name: Temperature
    color: "#03a9f4"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_interval_picker` | `true`, `false` | `false` | Buttons for the period: `1H`, `24H`, `7D` … Not together with the date picker. |
| `interval_options` | list | – | Which of these buttons: `15m`, `30m`, `1H`, `2H`, `4H`, `8H`, `12H`, `24H`, `3D`, `7D`, `14D`, `30D`, `90D`, `6M`, `1Y`. |
| `default_interval` | a button, such as `24H` | – | The button that is active when the card opens. Empty: the last one used. |
| `interval_picker_position` | `left`, `center`, `right` | `left` | Place of the buttons. |
| `show_pph_picker` | `true`, `false` | `false` | A list to change the points per hour on the card. |
| `pph_picker_position` | `left`, `center`, `right` | `left` | Its place. |
| `show_group_by_picker` | `true`, `false` | `false` | A list to change the grouping on the card. |
| `group_by_picker_position` | `left`, `center`, `right` | `left` | Its place. |
| `show_attribute_list` | `true`, `false` | `false` | A list for each entity to show one of its attributes instead. |
| `attribute_list_position` | `left`, `center`, `right` | `left` | Its place. |
| `fullscreen_button` | `true`, `false`, template | `false` | A button that opens the card in the full window. |
| `show_export` | `true`, `false`, template | `false` | A button to save the chart as a picture or as a CSV file. |
| `csv_delimiter` | `","`, `";"`, `"tab"` | `,` | Character between the CSV columns. Excel often needs `";"`. |
| `csv_decimal` | `"."`, `","` | `.` | Decimal sign in the CSV file. |

### Date picker

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/datepicker.png" alt="A date bar with arrows and buttons for day, week, month and year" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Energy
show_date_picker: true
date_picker_default_mode: month
auto_scale_points: true       # half hours for a day, days for a month
lower_bound: 0
entities:
  - entity: sensor.energy_total
    name: Energy
    color: "#26a69a"
    graph_type: bar
    aggregate_func: change
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_date_picker` | `true`, `false` | `false` | A bar with day, week, month, year, arrows and a calendar. |
| `date_picker_modes` | list | – | Which buttons: `day`, `week`, `month`, `year`, `last_1h`, `last_6h`, `last_12h`, `last_24h`, `last_7d`, `last_30d`, `last_12m` … |
| `date_picker_default_mode` | one of these modes | – | Always open with this period. Empty: the last one used. |
| `date_picker_step` | number | `1` | Show and move by several units at once, for example `4` weeks. |
| `date_picker_reset` | `true`, `false` | `false` | A button back to the start period. |
| `date_picker_position` | `top`, `bottom` | `top` | Bar above or below the chart. |
| `date_picker_nav_position` | `left`, `center`, `right` | `left` | Place of the arrows and the date. |
| `date_picker_shortcuts_position` | `left`, `center`, `right` | `right` | Place of the buttons. |
| `energy_date_sync` | `true`, `false` | `false` | Follow the date picker of the Energy dashboard. Not together with `show_date_picker`. |
| `energy_collection_key` | text starting with `energy_` | – | Follow one certain energy date picker when there are several. |

### Zoom and scroll

Drag over the chart to zoom in, double-click to go back. On a phone, press and hold first, or pinch with two fingers.

```yaml
type: custom:statistics-graph-chart-card
hours_to_show: 168            # load a week
max_visible_interval: 24      # show one day, scroll through the rest
show_zoom_buttons: true
entities:
  - entity: sensor.outdoor_temperature
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `brush_zoom` | `true`, `false` | `true` | Drag over the chart to zoom, double-click to go back. |
| `show_zoom_buttons` | `true`, `false` | `false` | Buttons to zoom in, zoom out and reset. |
| `drill_down` | `true`, `false` | `false` | Click a month to see its days, a day to see its hours. Needs `auto_scale_points: true`. |
| `max_visible_interval` | hours | – | Show only this much at once and scroll through the rest. |
| `scroll_mode` | `scrollbar`, `wheel` | `scrollbar` | Show a scroll bar, or hide it and scroll with the mouse wheel. Swiping works with both. |
| `extended_window_multiplier` | number | – | Load several times the chosen period and scroll back through it. |

### Cards that work together

One card shows the picker, the others follow. All of them have the same `sync_group`.

```yaml
# Card 1: has the date picker
type: custom:statistics-graph-chart-card
sync_group: energy
show_date_picker: true
tooltip_sync: true            # on every card: show the same moment in the tooltip
entities:
  - entity: sensor.solar_energy
```

```yaml
# Card 2: follows card 1
type: custom:statistics-graph-chart-card
sync_group: energy
tooltip_sync: true
entities:
  - entity: sensor.grid_import
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `sync_group` | text | – | One name for all pickers: cards with the same name show the same period and grouping. |
| `date_picker_group` | text | – | Share only the date picker. |
| `interval_picker_group` | text | – | Share only the interval buttons. |
| `pph_picker_group` | text | – | Share only the points-per-hour list. |
| `group_by_picker_group` | text | – | Share only the grouping list. |
| `tooltip_sync` | `true`, `false` | `false` | Point at one card, see the same moment on the others. Set it on every card. |
| `tooltip_sync_group` | text | – | Only with cards of the same name. |
| `zoom_sync` | `true`, `false` | `false` | Zoom one card, zoom the others too. Set it on every card. |
| `zoom_sync_group` | text | – | Only with cards of the same name. |
| `scroll_sync` | `true`, `false` | `false` | Scroll one card, scroll the others too. Set it on every card. |
| `scroll_sync_group` | text | – | Only with cards of the same name. |

### Lines and marks on the chart

*Where is the limit, and what happened then?*

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/annotations.png" alt="A comfort band, a limit line and the heating times behind the temperature" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Living room
height: 180
lower_bound: 19
upper_bound: 24
entities:
  - entity: sensor.living_room_temperature
    name: Temperature
    color: "#ff9800"
annotations:
  - type: band                # an area between two values
    value: 20
    value_end: 22
    label: Comfort
    color: "#43a047"
  - type: threshold           # a horizontal line
    value: 23
    label: Too warm
    color: "#e53935"
  - type: span                # while something was on
    entity: binary_sensor.heating
    state: "on"
    label: Heating
    color: "#fb8c00"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `annotations` | list | `[]` | Lines, bands and time spans on the chart. The table below lists what each entry can contain. |

What each entry of `annotations` can contain:

| Option | For | What it does | Default |
|---|---|---|---|
| `type` | all | `threshold` = horizontal line, `band` = area between two values, `event` = vertical line, `span` = area between two times | – |
| `value` | threshold, band | The value, an entity ID or `entity.attribute` | – |
| `value_end` | band | The other end of the band | – |
| `entity` | event, span | Mark when this entity changes to the state (`event`) or as long as it has it (`span`) | – |
| `state` | event, span | The state to look for | `on` |
| `attribute` | event, span | Look at this attribute instead of the state | – |
| `time` | event | A fixed time instead of an entity | – |
| `start`, `end` | span | Fixed times instead of an entity | – |
| `under` | span | Color only the area below the line of this entity | – |
| `fill_from` | span | Where the color starts: `bottom` = lower edge of the chart, `zero` = zero line | `zero` with `under`, otherwise `bottom` |
| `label` | all | Text beside it | – |
| `color` | all | Color | – |
| `opacity` | all | Strength, `0`–`1` | `0.15` for areas, `0.5` with `under`, `1` for lines |
| `show_values` | threshold, band | Add the value to the label | `true` |
| `label_color`, `label_font_size`, `label_opacity` | all | Look of the label | as the line, `10`, – |
| `label_position` | threshold, event | `left`, `right` or `top`, `bottom` | `right`, `top` |
| `line_width`, `line_style` | threshold, event | Width in pixels; `solid`, `dashed` or `dotted` | `1.5`; `dashed` for a threshold, `dotted` for an event |
| `behind` | all | `true` = draw the line or area behind the lines and bars of the entities; the label stays in front | `false` |
| `y_axis` | threshold, band | `secondary` = use the right axis | left axis |

## Entity options

These belong to one entry of the `entities` list and are indented below its `entity`.

### Which data

```yaml
entities:
  - entity: sensor.outdoor_temperature
    name: Outdoor
  - statistic_id: sensor.old_outdoor_sensor   # deleted, but its statistics still exist
    name: Outdoor (old sensor)
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `entity` | entity ID | **required** | The sensor to show. |
| `statistic_id` | statistic ID | – | Instead of `entity`: imported statistics, or a sensor you have deleted. |
| `name` | text, template | – | Name on the card. Not set: the name from Home Assistant. |
| `unit` | text | – | Your own unit. |
| `enabled` | `true`, `false`, an `input_boolean` | `true` | `false` ignores the entity completely. A helper switches it from the dashboard; `"!input_boolean.x"`, with the quotes, inverts it. |
| `data_source` | `auto`, `history`, `statistics` | – | Data source for this entity only. |
| `datetime_format` | – | – | Not used. Set `datetime_format` on the card. |

### Which number

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/grouping.png" alt="Hourly line in front of daily average bars" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Hours and days
hours_to_show: 168
group_by: hour
entities:
  - entity: sensor.outdoor_temperature
    name: Average of the day
    color: "#546e7a"
    graph_type: bar
    group_by: date            # only this entity: one bar per day
    show_state: false
  - entity: sensor.outdoor_temperature
    name: Outdoor
    color: "#03a9f4"
    show_fill: false
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `aggregate_func` | `avg`, `time_weighted_avg`, `min`, `max`, `last`, `first`, `median`, `sum`, `change`, `delta`, `diff` | `avg` | Which number a point shows. See [Aggregation](#aggregation). |
| `group_by` | `hour`, `2h` … `12h`, `date`, `week`, `month`, `year` | – | Another grouping for this entity, for example a daily bar behind an hourly line. |
| `points_per_hour` | whole number | – | Another resolution for this entity. |
| `decimals` | number | `1` | Decimals of the value. |
| `number_format` | `system`, `comma`, `dot` | `system` | `1.234,56` or `1,234.56`. |
| `change_ignore_zero` | `true`, `false` | `false` | With `change`: skip readings of `0` while a meter restarts. |
| `damp_reset_boundary` | `true`, `false` | `true` | With `max` per day: do not carry yesterday's total into the first minutes of today. |

What each `aggregate_func` does: [Aggregation](#aggregation).

### Lines, bars and fills

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/looks.png" alt="A line with its average and the range between lowest and highest value" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Wind
points_per_hour: 1
entities:
  - entity: sensor.wind_speed
    name: Wind
    color: "#26c6da"
    show_fill: false
    show_range_band: true     # lowest to highest value
    show_average: true        # dashed line at the average
    show_points: true
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `graph_type` | `line`, `step`, `bar`, `candlestick`, `state_strip` | `line` | How the entity is drawn in a Timeline chart. |
| `smooth` | `true`, `false` | `true` | Round the line. |
| `line_width` | pixels | `2.5` | Thickness of the line. |
| `line_style` | `solid`, `dashed`, `dotted` | `solid` | Pattern of the line. |
| `show_line` | `true`, `false` | `true` | `false` leaves only the fill or the points. |
| `show_fill` | `true`, `false` | `true` | Fill the area below the line. |
| `fill_opacity` | `0`–`1` | `0.4`, bars `0.85` | Strength of the fill or of the bars. |
| `gradient` | `true`, `false` | `true` | Fade the fill towards the axis. |
| `show_points` | `true`, `false` | `false` | A dot at each value. |
| `point_size` | `0.5`–`20` pixels | automatic | Radius of the dots. |
| `show_range_band` | `true`, `false` | `false` | A shaded band from the lowest to the highest value behind the line. |
| `show_average` | `true`, `false` | `false` | A dashed line at the average. |
| `moving_averages` | list | – | Smoothed lines: `period` (number of points), `color`, `width`, `show_label` and `name` for each. |
| `z_index` | number | `0` | Higher numbers are drawn in front. |
| `invert` | `true`, `false` | `false` | Turn the values upside down, for example to draw export below zero. |

**Moving averages** smooth a restless line. `period` counts points, so with `group_by: date` a period of 7 is a week:

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/moving.png" alt="Daily bars with a seven day average line" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Energy with 7 day average
hours_to_show: 1080
group_by: date
lower_bound: 0
entities:
  - entity: sensor.energy_total
    name: Energy
    color: "#455a64"
    graph_type: bar
    aggregate_func: change
    moving_averages:
      - period: 7
        color: "#ffca28"
        width: 2.5
        show_label: true
```

### Colors

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/thresholds.png" alt="A line that is blue when cold, green when mild and red when warm" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Outdoor
hours_to_show: 72
entities:
  - entity: sensor.outdoor_temperature
    name: Temperature
    state_color: threshold    # color the live value too
    color_thresholds:
      enabled: true
      values:
        - value: 0
          color: "#29b6f6"
        - value: 12
          color: "#66bb6a"
        - value: 20
          color: "#ef5350"
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `color` | color, template, `threshold` | another one for each entity | Color of the line, the bars and the dot. |
| `color_thresholds` | object | – | Colors by value. See below. |
| `rise_fall_colors` | object | – | Colors by direction: rising, falling, steady. See below. |
| `point_colors` | color, template, `threshold` | as the line | Color of the dots. `threshold` gives each dot the color of its value. |
| `icon_color` | color, `threshold` | – | Color of the icon. |
| `state_color` | color, `threshold` | – | Color of the live value. |

Inside `color_thresholds`:

| Option | What it does | Default |
|---|---|---|
| `enabled` | Switch it on | `false` |
| `values` | List of `value` and `color`. The color applies above its value, the lowest one also below it | – |
| `transition` | `smooth` blends the colors, `hard` changes them at once | `smooth` |
| `direction` | `vertical` colors by height, `horizontal` colors each piece of the line by its value | `vertical` |
| `relative` | `true`: the values are percentages, from the lowest (`0`) to the highest (`100`) on the chart | `false` |
| `last_color` | `true`: the whole line takes the color of the newest value | `false` |

Inside `rise_fall_colors`:

| Option | What it does | Default |
|---|---|---|
| `enabled` | Switch it on. Not together with `color_thresholds` | `false` |
| `increase`, `decrease`, `stable` | Color while the value rises, falls or stays | the entity's color; the editor fills in green, red and gray |

### Values on the chart

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/extrema.png" alt="Marks at the lowest and the highest value" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Outdoor
height: 180
entities:
  - entity: sensor.outdoor_temperature
    name: Temperature
    color: "#03a9f4"
    show_extrema: always
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_extrema` | `never`, `click`, `always` | `click` | Mark the lowest and highest value. |
| `show_extrema_min` | `true`, `false` | `true` | Mark the lowest value. |
| `show_extrema_max` | `true`, `false` | `true` | Mark the highest value. |
| `extrema_show_timestamp` | `true`, `false` | `true` | Write the time below it. |
| `extrema_color` | color | – | Text color of the marks. |
| `extrema_font_size` | pixels | `13` | Font size of the marks. |
| `extrema_bg_color` | color | – | Background of the marks. |
| `extrema_bg_opacity` | `0`–`1` | `1` | Strength of that background. |
| `show_data_labels` | `true`, `false` | `false` | Write the value above every point or bar. |
| `data_labels_font_size` | pixels | automatic | Font size of these values. |

### Live value above the chart

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/state.png" alt="A large live value with the lowest value of the day beside it" width="480">

```yaml
type: custom:statistics-graph-chart-card
entities:
  - entity: sensor.outdoor_temperature
    name: Outdoor
    color: "#03a9f4"
    state_size: 26px
    show_second_state_as: min # also show the lowest value
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_state` | `true`, `false` | `true` | Show the live value above the chart. |
| `primary_state_as` | `last`, `sum`, `avg`, `min`, `max`, `first` | – | Show this number of the period instead of the live value. |
| `show_second_state_as` | `min`, `max`, `avg`, `sum`, `first`, `last`, `pct` | – | Show a second number beside it. `pct` is the share in percent (Pie, Ranking, Polar Area). |
| `show_timestamp` | `true`, `false` | `false` | With `primary_state_as: min`, `max`, `first` or `last`: add the time of that value. |
| `show_range_values` | `true`, `false` | `false` | Only with `primary_state_as`: add the lowest and highest value of the period. |
| `hide_name` | `true`, `false` | `false` | Show the value without the name. |
| `name_position` | `below` | left of the value | Write the name below a larger value. |
| `align_state` | `left`, `center`, `right`, `bottom-left`, `bottom-center`, `bottom-right` | `left` | Place of the live value, above or below the chart. |
| `show_color_dot` | `true`, `false` | `true` | Show the colored dot. |
| `state_adaptive_color` | `true`, `false` | `false` | Color value and icon like the line. |
| `icon` | `mdi:…` | – | Icon beside the name. |
| `icon_size` | CSS size | – | Size of the icon. |
| `name_size` | CSS size | – | Font size of the name. |
| `state_size` | CSS size | – | Font size of the live value. |
| `show_trend_icon` | `true`, `false` | `true` | Show ▲ or ▼ for the current direction. |
| `trend_period_hours` | hours | `1` | Period over which the direction is measured. `0` is the whole chart. |
| `trend_icon_size` | CSS size | – | Size of the arrow. |
| `trend_up_color` | color | – | Color of ▲. |
| `trend_down_color` | color | – | Color of ▼. |
| `trend_stable_color` | color | – | Color of the sign for no change. |
| `tap_action` | object | – | What a tap does. See [Tap actions](#tap-actions). Empty: a tap hides or shows the line. |
| `show_state_last` | `true`, `false` | `false` | Older way to write `primary_state_as: last`. |

### Show, hide and list

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/stats.png" alt="A block with minimum, average and maximum below the chart" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Living room
entities:
  - entity: sensor.living_room_temperature
    name: Temperature
    color: "#ff9800"
    show_in_legend: true
    legend_stats:
      - min
      - avg
      - max
      - unit
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `show_graph` | `true`, `false` | `true` | `false` shows only the live value, without a line. |
| `show_in_legend` | `true`, `false` | `false` | A block below the chart with minimum, average and maximum. |
| `legend_stats` | list of `min`, `avg`, `max`, `last`, `sum`, `live`, `unit` | `min`, `avg`, `max` | Which numbers that block shows. |
| `show_in_compact_legend` | `true`, `false` | `true` | List the entity in the legend of `show_legend`. |
| `hide_on_tooltip` | `true`, `false` | `false` | Leave the entity out of the tooltip. |
| `tooltip_name` | text | – | Another name in the tooltip. |
| `auto_hide` | `true`, `false` | `false` | Start hidden; the reader shows it from the legend. |
| `auto_hide_threshold` | `"<10"`, `">10"`, `"=0"` … | – | With `auto_hide`: hidden only while all its values match. |

### Axis, stack and page

```yaml
stacked: true
entities:
  - entity: sensor.solar_energy
    graph_type: bar
    stack_group: production   # one stack
  - entity: sensor.grid_export
    graph_type: bar
    stack_group: production
  - entity: sensor.grid_import
    graph_type: bar
    stack_group: use          # a second stack beside it
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `y_axis` | `primary`, `secondary`, `independent` | `primary` | Left axis, right axis, or a hidden scale of its own. |
| `lower_bound` | number, `"~0"`, `"!0"`, entity ID | – | Lower end of the scale, also of a Gauge or Radial Bar. On a Timeline lower values still extend it; for a fixed end, set it on the card. |
| `upper_bound` | number, `"~100"`, `"!100"`, entity ID | – | Upper end of the scale. On a Timeline higher values still extend it; `"!100"` is never exceeded. |
| `stacked` | `true`, `false` | as the card | Stack this entity, or keep it out of the stack. |
| `stack_group` | text | – | Only with `stacked: true`: entities with the same name share a stack; bars with another name stand beside it. |
| `graph_group` | text | – | Draw the entity on another page of the card. Dots below the chart change the page. |

### Compare and forecast

*Is it more than last time?*

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/compare.png" alt="Today as a line, yesterday as a dashed line" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Today and yesterday
graph_start: day              # from midnight
show_full_period: true        # keep the whole day on the axis
entities:
  - entity: sensor.house_power
    name: Power
    color: "#ef5350"
    compare: yesterday
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `compare` | `yesterday`, `last_week`, `last_month`, `last_year`, `previous_period`, hours, object, list | – | Draw an earlier period as a faded line. The table below lists the object form. |
| `offset` | hours, entity ID | `0` | Move the entity back in time: `24` draws yesterday's values over today. |
| `forecast_horizon` | hours | – | Move the values forward, for sensors that predict a later hour. |
| `solar_forecast` | `true`, `false` | `false` | Instead of `entity`: the solar forecast of the Energy dashboard. |
| `solar_forecast_source` | statistic ID | – | Only the forecast of this solar source. |
| `fixed_value` | `true`, `false` | `false` | A flat line at the current value, for example a target from an `input_number`. |

`compare` can also be a block with its own look, or a list of several blocks:

```yaml
    compare:
      period: last_week
      color: "#9c27b0"
      opacity: 0.6
```

| Option | What it does | Default |
|---|---|---|
| `period` | `previous_period`, `yesterday`, `last_week`, `last_month`, `last_year` or a number of hours | `previous_period` |
| `periods_back` | How many of these periods back | `1` |
| `layout` | `overlay` draws it over the current period, `sequential` to its left (only with `previous_period`) | `overlay` |
| `label` | Your own words behind the name | the period |
| `color`, `opacity`, `line_style`, `line_width` | Look of the earlier period | faded, `0.45`, `dashed`, as the line |
| `show_fill`, `show_points`, `show_average` | Fill, dots and average line | `false` |
| `show_delta` | Show the difference in percent in the tooltip | `true` |
| `show_in_legend`, `show_in_compact_legend`, `hide_on_tooltip` | Where it is listed | as the entity |
| `hide_on_load`, `auto_hide_threshold` | Start hidden; only while its values match | `false`, – |

### Calculate

*Energy to cost, inside minus outside, W to kW.*

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/cost.png" alt="Energy cost per day" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Cost per day
hours_to_show: 336
group_by: date
lower_bound: 0
entities:
  - entity: sensor.energy_total
    name: Cost
    unit: "€"
    color: "#ffca28"
    graph_type: bar
    aggregate_func: change
    price_entity: sensor.electricity_price   # price per kWh
```

```yaml
entities:
  - entity: sensor.living_room_temperature
    name: Warmer than outside
    ref_entity: sensor.outdoor_temperature   # inside minus outside
  - entity: sensor.house_power
    value_factor: -3                         # W to kW
    unit: kW
  - entity: sensor.gas_volume
    value_transform: "return x * 10.5;"      # your own formula
    unit: kWh
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `value_factor` | whole number | `0` | Move the decimal point: `-3` turns W into kW, `3` kW into W. |
| `value_transform` | JavaScript | – | Calculate each value: `"return x * 1.2;"`. Also knows `min`, `max`, `avg`, `t`, `now`, `hour` … |
| `ref_entity` | entity ID | – | A second entity to calculate with. |
| `ref_op` | `subtract`, `add`, `multiply`, `divide`, `reverse_subtract`, `reverse_divide` | `subtract` | What to do with it. |
| `ref_attribute` | attribute | – | Use an attribute of the second entity. |
| `price_entity` | entity ID | – | Multiply by the price that was valid at that time: energy becomes cost. |
| `price_attribute` | attribute | – | Read the price from an attribute. |

A `ref_entity` that is `on` or `off` counts as 1 or 0: with `ref_op: multiply` the value drops to 0 while the device is off.

### Prices and lists from attributes

Some integrations keep a whole list in one attribute, for example the prices of the coming hours.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/prices.png" alt="Electricity prices of today and tomorrow as bars" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Electricity prices
graph_start: day
graph_span: 2d                # today and tomorrow
show_full_period: true
lower_bound: 0
entities:
  - entity: sensor.electricity_prices
    name: Price
    unit: ct/kWh
    graph_type: bar
    data_attribute: prices    # the attribute with the list
    data_time_field: start
    data_value_field: price
    show_state: false
    color_thresholds:
      enabled: true
      relative: true          # 0 = cheapest, 100 = most expensive
      values:
        - value: 0
          color: "#43a047"
        - value: 50
          color: "#fdd835"
        - value: 100
          color: "#e53935"
```

| Integration | `data_attribute` | `data_time_field` | `data_value_field` |
|---|---|---|---|
| EPEX Spot | `data` | `start_time` | `price_per_kwh` |
| Nordpool | `raw_today` | `start` | `value` |
| Tibber | `price_info` | `startsAt` | `total` |
| Solcast | `detailedForecast` | `period_start` | `pv_estimate` |

| Option | Values | Default | What it does |
|---|---|---|---|
| `attribute` | attribute | – | Show an attribute instead of the state, for example `current_temperature` of a thermostat. |
| `data_attribute` | attribute | – | Read a whole list from an attribute, such as tomorrow's prices. |
| `data_time_field` | field name | `start_time` | Field with the time in each list entry. |
| `data_value_field` | field name | `price_per_kwh` | Field with the value. |
| `data_value_expression` | formula | – | Calculate the value from several fields: `"(price + tax) * 1.21"`. |
| `data_vars` | names and entity IDs | – | Entities to use in that formula. |
| `data_time_unit` | `iso`, `epoch_seconds`, `epoch_ms`, `hour_of_day`, `day_of_month`, `day_of_year`, `week_of_year`, `month_of_year` | `iso` | What the time field contains. |
| `data_time_year` | year | this year | Year for the units without one. |

### Gaps and states

`state_map` gives text states a place on the chart, a name and a color. The first entry is the lowest.

<img src="https://raw.githubusercontent.com/cataseven/Statistics-Graph-Chart-Card/main/images/readme/statemap.png" alt="A washing machine as steps between its states" width="480">

```yaml
type: custom:statistics-graph-chart-card
card_header: Washing machine
points_per_hour: 12
entities:
  - entity: sensor.washing_machine
    name: State
    color: "#42a5f5"
    graph_type: step
    aggregate_func: last      # states have no average
    state_map:
      - value: "idle"
        label: Idle
      - value: "washing"
        label: Washing
      - value: "spinning"
        label: Spinning
```

| Option | Values | Default | What it does |
|---|---|---|---|
| `break_on_null` | `true`, `false` | `false` | Leave a gap when no new value came for a while (at most 30 minutes), for example because the sensor was unavailable. With `raw` and `time_weighted_avg` only while it was unavailable. |
| `carry_forward_ms` | milliseconds | – | Your own limit for such a gap. |
| `state_map` | list | – | Order, names and colors for text states: `value` (the state), `label` and `color` for each. |
| `share_state` | a state, such as `on` | – | The state that `state_timeline_show_share` measures. |

## Reference

### Aggregation

What `aggregate_func` makes of the values 10, 25, 5, 30, 28 in one hour or day:

| Value | Result | Meaning | Good for |
|---|---|---|---|
| `avg` | 19.6 | average | temperature, humidity, power |
| `min` | 5 | lowest | coldest temperature |
| `max` | 30 | highest | peaks, counters that restart every day |
| `median` | 25 | middle value | sensors with short outliers |
| `first` | 10 | first value | opening price |
| `last` | 28 | last value | slowly changing values |
| `sum` | 98 | all added up | amounts per reading, such as rain per hour |
| `change` | 40 | all increases added up | energy, gas and water meters |
| `diff` | 18 | last minus first | how much it rose or fell |
| `delta` | 25 | highest minus lowest | how much it moved |
| `time_weighted_avg` | – | average, each value counts for as long as it lasted | power and other sensors that report only when they change |

With 1 kW for 45 minutes and 3 kW for 15 minutes, `time_weighted_avg` gives 1.5 for the hour and `avg` gives 2.

### Axis limits

| You write | Meaning |
|---|---|
| `lower_bound: 0` | Always exactly 0. |
| `lower_bound: "~0"` | 0, or lower when the values go lower. |
| `lower_bound: "!0"` | Follows the values, but never goes below 0. |
| `lower_bound: input_number.lowest` | Taken from this entity. `"~input_number.lowest"` and `"!input_number.lowest"` work too. |

`upper_bound` works the same way in the other direction. Limits can stand on the card, for an axis, or on an entity. On an entity of a Timeline a plain number does not fix the axis: other values can still widen it.

### Date formats

| Value | Example | Value | Example |
|---|---|---|---|
| `DD/MM` | 24/01 | `MM/DD` | 01/24 |
| `DD/MM HH:mm` | 24/01 14:35 | `MM/DD hh:mm A` | 01/24 02:35 PM |
| `HH:mm` | 14:35 | `hh:mm A` | 02:35 PM |
| `hA` | 2PM | `h:mm A` | 2:35 PM |
| `YYYY-MM-DD` | 2026-01-24 | `YYYY-MM-DD HH:mm` | 2026-01-24 14:35 |
| `DD MMM YYYY` | 24 Jan 2026 | `MMM YY` | Jan 26 |
| `ddd` | Sat | `dddd` | Saturday |
| `ddd DD MMM` | Sat 24 Jan | `ddd DD/MM` | Sat 24/01 |

### Tap actions

```yaml
entities:
  - entity: sensor.outdoor_temperature
    tap_action:
      action: navigate
      navigation_path: /lovelace/weather
```

| `action` | What it does | Needs |
|---|---|---|
| `more-info` | Open the entity's window | – |
| `navigate` | Go to another dashboard page | `navigation_path` |
| `url` | Open a web page | `url_path` |
| `toggle` | Switch the entity on or off | – |
| `perform-action` | Run an action (older name: `call-service`) | `perform_action`, `target`, `data` |
| `none` | Nothing | – |

### Templates

Names, colors and many on/off options also accept Home Assistant templates. They update by themselves:

```yaml
show_legend: "{{ is_state('input_boolean.details', 'on') }}"
entities:
  - entity: sensor.outdoor_temperature
    color: "{{ 'red' if states('sensor.outdoor_temperature') | float(0) > 25 else 'green' }}"
```

Details: [Templates](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/Templates).

## Common questions

<details>
<summary><b>The card is not there after the installation</b></summary>

Reload the browser with **Ctrl + F5**. If you installed it by hand, check that the resource is of the type `module` and that its path matches the file name exactly.

</details>

<details>
<summary><b>A setting has no effect</b></summary>

It probably stands on the wrong level: a card option below an entity, or an entity option on the left edge. See [How a card is built](#how-a-card-is-built).

</details>

<details>
<summary><b>I want one point per day, but the smallest setting is one per hour</b></summary>

Use `group_by: date` instead of `points_per_hour`. In the editor it is **Chart Settings → Chart → Group By → Date**.

</details>

<details>
<summary><b>How do I make the chart higher, or show only the chart?</b></summary>

- **Higher:** `height: 300` (the default is `150`). In the editor: **Card Settings → Card Styling → Height**.
- **Only the chart:** set `show_state: false` on each entity and leave `card_header` empty.

</details>

<details>
<summary><b>My chart ends after about ten days</b></summary>

Home Assistant keeps the detailed history for about ten days. Older data comes from its long-term statistics, and those exist only for sensors with a `state_class` (`measurement`, `total` or `total_increasing`). You see it under **Developer Tools → States**.

</details>

<details>
<summary><b>My energy bars show the meter reading, not what I used</b></summary>

The sensor is a meter that only counts up, and the chart shows its reading. Set `aggregate_func: change` to see what was used in each hour, day or month.

</details>

<details>
<summary><b>An option is missing in the editor</b></summary>

The editor shows only the options that fit the chosen chart type and the switches that are on. Nothing is lost: a hidden option keeps its value and comes back when it fits again. The search box at the top finds every option shown at that moment. A few options exist only in YAML.

</details>

<details>
<summary><b>The card speaks English, but my Home Assistant does not</b></summary>

The card has 16 languages; in any other language it stays English. If yours is one of them, `translations.js` is missing or older than the card. With HACS, download the card again. After a manual installation, copy both files from the same release.

</details>

More answers: [Troubleshooting and FAQ](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki/Troubleshooting-and-FAQ).

## Help and support

- **More depth:** the [wiki](https://github.com/cataseven/Statistics-Graph-Chart-Card/wiki) explains every feature in detail, with its special cases.
- **What is new:** [Releases](https://github.com/cataseven/Statistics-Graph-Chart-Card/releases).
- **A question or an idea:** start a [discussion](https://github.com/cataseven/Statistics-Graph-Chart-Card/discussions).
- **Something is broken:** open an [issue](https://github.com/cataseven/Statistics-Graph-Chart-Card/issues) with the YAML of the card, the versions of the card and of Home Assistant, and a screenshot.

If you like the card, give it a ⭐ on GitHub or buy me a coffee. Both keep it going.

<a href="https://www.buymeacoffee.com/cataseven" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>

Thanks to [@andyblac](https://github.com/andyblac), who wrote the first version of the wiki ([discussion #329](https://github.com/cataseven/Statistics-Graph-Chart-Card/discussions/329)).

[![Star History Chart](https://api.star-history.com/svg?repos=cataseven/Statistics-Graph-Chart-Card&type=date&legend=top-left)](https://www.star-history.com/#cataseven/Statistics-Graph-Chart-Card&type=date&legend=top-left)
