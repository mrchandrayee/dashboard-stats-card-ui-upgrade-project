# Dashboard Stats Card UI Upgrade — Runnable Project

Recreation of the uploaded **“DASHBOARD STATS CARD UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Stats Card
Three horizontal white metric cards:
- Total Revenue — **$24,500**, +12.5% from last week
- Total Users — **8,420**, +8.2% from last week
- Total Orders — **1,240**, +16.4% from last week

Each uses a purple gradient icon tile and a subtle border/shadow.

### Premium Stats Card
- Lavender neumorphic cards with large soft shadows and inset highlights.
- Revenue, Users and Orders metric cards.
- Purple gradient icon tiles.
- Green growth badges.
- Mini trend line charts and “vs last week” footers.
- Reporting period selector: 7D, 30D, 90D, 1Y.
- Values, growth percentages, chart lines and period status update when a range is selected.

## Functional interactions
- Select 7D / 30D / 90D / 1Y.
- Animated counters transition to the selected period's sample values.
- Growth badges update.
- Mini chart trend paths update.
- Active range button and `aria-pressed` state update.
- Responsive stacked layout on mobile.

The range data is illustrative front-end demo data, not connected to a live analytics backend.

## Readable source code transcribed from the video

### HTML (visible structure)

```html
<div class="premium-stats-grid">
  <div class="premium-stat-card">
    <div class="premium-card-top">
      <div class="premium-icon revenue-icon">
        <i class="iconoir-wallet"></i>
      </div>
      <span class="growth-badge">↗ 12.5%</span>
    </div>
    <div class="premium-stat-info">
      <p>Total Revenue</p>
      <h2 data-count="24500"
        data-currency="true">$0</h2>
    </div>
    <div class="mini-chart revenue-chart"></div>
    <div class="card-footer"></div>
  </div>
</div>
```

### CSS (legible on-screen portions)

```css
.premium-stat-card {
  background: #eeecff;
  border-radius: 32px;
  box-shadow: 20px 20px 40px rgba(0, 0, 0, .15),
    inset -10px -10px 20px rgba(0, 0, 0, .12),
    inset 10px 10px 20px rgba(255, 255, 255, .85);
  transition: all 0.4s ease;
}

.growth-badge {
  color: #07864f;
  background: #e3f8ee;
}

.filter-glider {
  background: linear-gradient(120deg, #974bfa, #6826df);
  transition: all 0.3s ease;
}
```

### JavaScript (visible logic, normalized for readability)

```js
premiumCards.forEach(card => {
  const counter = card.querySelector("[data-count]");
  const growth = card.querySelector(".growth-badge");
  if (!counter) return;
  counter.dataset.count = value;
  animateCounter(counter, value);
  if (growth) growth.textContent = `↗ ${growthValue}%`;
});
updateMiniCharts(period);
```

The source editor is small. The visible class names, metrics, sample values, CSS colors, shadows and JS update flow are preserved where legible. The rest of the complete HTML/CSS/JS implementation is reconstructed to make the dashboard demo runnable.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
dashboard-stats-card-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the video UI and readable source fragments, not a byte-for-byte extraction of the creator's complete original source project.
