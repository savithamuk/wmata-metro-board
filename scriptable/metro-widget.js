// WMATA Metro Board — Scriptable iOS Widget
// Setup: paste this file into Scriptable, set API_KEY below,
// then long-press the widget and set the station code as the widget parameter.

const API_KEY = "YOUR_WMATA_API_KEY";
const DEFAULT_STATION = "A01"; // Metro Center Red Line

const LINE_COLORS = {
  RD: "#bf0d3e",
  BL: "#009cde",
  OR: "#ed8b00",
  SV: "#919d9d",
  YL: "#ffd100",
  GR: "#00b140",
};

const BG_COLOR = new Color("#0a0a0a");
const ORANGE = new Color("#ff6a00");
const DIM = new Color("#555555");
const WHITE = new Color("#f0f0f0");

const stationCode = args.widgetParameter || DEFAULT_STATION;

function minSortKey(min) {
  if (min === "BRD") return -2;
  if (min === "ARR") return -1;
  const n = parseInt(min, 10);
  return isNaN(n) ? 999 : n;
}

async function fetchPredictions() {
  const req = new Request(
    `https://api.wmata.com/StationPrediction.svc/json/GetPrediction/${stationCode}`
  );
  req.headers = { "api_key": API_KEY };
  const data = await req.loadJSON();
  const trains = data.Trains || [];

  const grouped = { "1": [], "2": [] };
  for (const t of trains) {
    if (t.Group === "1" || t.Group === "2") {
      grouped[t.Group].push(t);
    }
  }

  return ["1", "2"].map(g => ({
    group: g,
    trains: grouped[g]
      .sort((a, b) => minSortKey(a.Min) - minSortKey(b.Min))
      .slice(0, 2),
  })).filter(g => g.trains.length > 0);
}

function addTrainRow(widget, train) {
  const row = widget.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();

  const lineColor = new Color(LINE_COLORS[train.Line] || "#ff6a00");
  const lineText = row.addText(train.Line);
  lineText.textColor = lineColor;
  lineText.font = Font.boldMonospacedSystemFont(11);

  row.addSpacer(6);

  const dest = row.addText(
    train.DestinationName.length > 16
      ? train.DestinationName.substring(0, 15) + "…"
      : train.DestinationName
  );
  dest.textColor = ORANGE;
  dest.font = Font.monospacedSystemFont(11);

  row.addSpacer();

  const minLabel = train.Min === "BRD" ? "BRD"
    : train.Min === "ARR" ? "ARR"
    : `${train.Min}m`;
  const minText = row.addText(minLabel);
  minText.textColor = WHITE;
  minText.font = Font.boldMonospacedSystemFont(11);
}

async function buildWidget() {
  const widget = new ListWidget();
  widget.backgroundColor = BG_COLOR;
  widget.setPadding(10, 12, 10, 12);

  const header = widget.addText("WMATA " + stationCode);
  header.textColor = DIM;
  header.font = Font.boldMonospacedSystemFont(9);

  widget.addSpacer(6);

  try {
    const groups = await fetchPredictions();
    if (groups.length === 0) {
      const noTrains = widget.addText("NO TRAINS");
      noTrains.textColor = DIM;
      noTrains.font = Font.monospacedSystemFont(11);
    } else {
      for (let i = 0; i < groups.length; i++) {
        if (i > 0) {
          widget.addSpacer(4);
          const divider = widget.addText("────────────────");
          divider.textColor = new Color("#222222");
          divider.font = Font.monospacedSystemFont(7);
          widget.addSpacer(2);
        }
        for (const train of groups[i].trains) {
          addTrainRow(widget, train);
          widget.addSpacer(2);
        }
      }
    }
  } catch (e) {
    const errText = widget.addText("ERROR: " + e.message);
    errText.textColor = new Color("#cc0000");
    errText.font = Font.monospacedSystemFont(10);
  }

  widget.addSpacer();

  const updated = widget.addText(
    "Updated " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );
  updated.textColor = DIM;
  updated.font = Font.monospacedSystemFont(7);

  return widget;
}

const widget = await buildWidget();

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  await widget.presentMedium();
}

Script.complete();
