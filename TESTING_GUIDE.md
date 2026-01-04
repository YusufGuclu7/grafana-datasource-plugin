# Testing & Demo Guide
## Yusuf Güçlü Data Source Plugin

**Developed by:** Yusuf Güçlü
**Course:** Advanced Web Programming - İstanbul Kültür Üniversitesi 2025

---

## 🎬 Demo Video Script (1-2 minutes)

### Introduction (10 seconds)
"Hello, this is Yusuf Güçlü presenting my Advanced Web Programming final project - a Grafana Data Source Plugin with AI-powered features."

### Part 1: Plugin Installation (15 seconds)
1. Show Grafana homepage
2. Navigate to **Connections** → **Data Sources**
3. Highlight "Yusuf Güçlü Data Source" in the list
4. Say: "The plugin has been successfully installed and appears in the data source list."

### Part 2: Configuration (20 seconds)
1. Click on the plugin
2. Show configuration editor with:
   - Developer banner: "🚀 Yusuf Güçlü Data Source Plugin"
   - API URL field
   - Timeout settings
   - Developer info section showing requirements checklist
3. Click **Save & Test**
4. Show success message: "✅ Successfully connected to API! Developed by Yusuf Güçlü"
5. Say: "The mandatory requirement of displaying my name is fulfilled."

### Part 3: Query Editor - Basic Features (25 seconds)
1. Create new dashboard → Add panel
2. Select "Yusuf Güçlü Data Source"
3. Show query editor header: "Developed by Yusuf Güçlü"
4. Demonstrate query parameters:
   - Select **Endpoint**: posts
   - Set **Limit**: 10
   - Choose **Format**: Table
5. Show data in table format
6. Say: "REST API integration working, data fetched from JSONPlaceholder API."

### Part 4: Time-Series Format (15 seconds)
1. Change **Format** to Time Series
2. Show the chart visualization
3. Point out "by Yusuf Güçlü" in panel title
4. Say: "Data successfully converted to time-series format."

### Part 5: AI Features (WOW Factor) (20 seconds)
1. Enable **AI Analysis** toggle
2. Select **Summary**
3. Show AI insights appearing in panel notices:
   - "📊 Dataset contains X records"
   - "🔢 Found Y numeric fields"
4. Change to **Prediction**
5. Show predicted value appearing in chart
6. Change to **Anomaly Detection**
7. Show anomaly detection results
8. Say: "AI-powered analysis provides summaries, predictions, and anomaly detection."

### Part 6: Error Handling (10 seconds)
1. Go back to data source configuration
2. Change API URL to invalid address
3. Save & Test
4. Show error message: "❌ Cannot connect to..."
5. Say: "Comprehensive error handling implemented."

### Conclusion (10 seconds)
1. Show features checklist (can be screenshot overlay):
   - ✅ REST API Integration
   - ✅ Query Parameters
   - ✅ Time-Series & Table Formats
   - ✅ Error Handling
   - ✅ AI Analysis
   - ✅ Developer Name Displayed
2. Say: "Thank you for watching! All project requirements met with bonus features."

**Total Duration:** ~2 minutes

---

## 📸 Screenshot Checklist

### Screenshot 1: Data Source List
**Filename:** `01-datasource-list.png`

**What to show:**
- Grafana Data Sources page
- "Yusuf Güçlü Data Source" visible in the list
- Highlight/circle the plugin name

**How to capture:**
1. Go to Connections → Data Sources
2. Take full-screen screenshot
3. Use image editor to highlight the plugin name

---

### Screenshot 2: Configuration Editor
**Filename:** `02-configuration-editor.png`

**What to show:**
- Purple gradient header with "🚀 Yusuf Güçlü Data Source Plugin"
- API Configuration section
- Developer Information section with requirements checklist
- "Developed by Yusuf Güçlü" clearly visible

**How to capture:**
1. Click on "Yusuf Güçlü Data Source"
2. Scroll to show full configuration page
3. Take screenshot showing the entire form

---

### Screenshot 3: Connection Test Success
**Filename:** `03-connection-test.png`

**What to show:**
- Green success message
- "✅ Successfully connected to API! Developed by Yusuf Güçlü"

**How to capture:**
1. In configuration page
2. Click "Save & Test"
3. Take screenshot when success message appears

---

### Screenshot 4: Query Editor UI
**Filename:** `04-query-editor.png`

**What to show:**
- Developer attribution banner at top
- All query parameters:
  - Endpoint dropdown
  - Limit selector
  - Format selector
  - Search field
- AI Analysis section with toggle and options
- Features list at bottom

**How to capture:**
1. Create new dashboard → Add panel
2. Select Yusuf Güçlü Data Source
3. Take screenshot of entire query editor

---

### Screenshot 5: Table View with Data
**Filename:** `05-table-view.png`

**What to show:**
- Data displayed in table format
- Panel title showing "posts - by Yusuf Güçlü"
- Multiple rows of data from API
- Column headers

**How to capture:**
1. With query editor configured (posts, limit 10, table format)
2. Take screenshot showing the data table panel

---

### Screenshot 6: Time-Series Chart
**Filename:** `06-timeseries-chart.png`

**What to show:**
- Data visualized as time-series chart
- Panel title with "by Yusuf Güçlü"
- Chart with data points

**How to capture:**
1. Change format to Time Series
2. Take screenshot of the chart panel

---

### Screenshot 7: AI Analysis - Summary
**Filename:** `07-ai-summary.png`

**What to show:**
- AI Analysis enabled
- Panel notices showing:
  - Summary text
  - Insights bullets
- "🤖 AI Analysis:" prefix visible

**How to capture:**
1. Enable AI Analysis
2. Select Summary type
3. Take screenshot showing panel with AI insights in notices

---

### Screenshot 8: AI Analysis - Prediction
**Filename:** `08-ai-prediction.png`

**What to show:**
- Time-series chart with predicted value
- AI insight showing "Predicted next value: X.XX"
- Future data point visible in chart

**How to capture:**
1. Keep time-series format
2. Change AI type to Prediction
3. Take screenshot showing chart with prediction

---

### Screenshot 9: Error Handling
**Filename:** `09-error-handling.png`

**What to show:**
- Red error message in connection test
- "❌ Cannot connect to..." message
- Error panel in dashboard (optional)

**How to capture:**
1. In configuration, enter invalid URL
2. Click Save & Test
3. Take screenshot of error message

---

### Screenshot 10: Final Dashboard
**Filename:** `10-final-dashboard.png`

**What to show:**
- Complete dashboard with multiple panels:
  - Table view panel
  - Time-series panel
  - AI analysis enabled panel
- All showing "by Yusuf Güçlü"

**How to capture:**
1. Create 2-3 panels with different configurations
2. Arrange in dashboard
3. Take full dashboard screenshot

---

## ✅ Manual Testing Checklist

### Plugin Installation Tests

- [ ] **Test 1.1:** Plugin appears in Grafana data sources list
- [ ] **Test 1.2:** Plugin logo displays correctly
- [ ] **Test 1.3:** Plugin description shows correctly

### Configuration Tests

- [ ] **Test 2.1:** Configuration page loads without errors
- [ ] **Test 2.2:** Developer name "Yusuf Güçlü" is prominently displayed
- [ ] **Test 2.3:** Default API URL is pre-filled
- [ ] **Test 2.4:** Can save configuration
- [ ] **Test 2.5:** "Save & Test" shows success message
- [ ] **Test 2.6:** Success message includes developer name

### Query Editor Tests

- [ ] **Test 3.1:** Query editor loads correctly
- [ ] **Test 3.2:** Developer attribution banner visible
- [ ] **Test 3.3:** Endpoint dropdown has all options
- [ ] **Test 3.4:** Limit dropdown has all values
- [ ] **Test 3.5:** Format dropdown has Table and Time Series
- [ ] **Test 3.6:** Search field accepts input
- [ ] **Test 3.7:** AI toggle works
- [ ] **Test 3.8:** AI type dropdown appears when AI enabled

### REST API Integration Tests

- [ ] **Test 4.1:** Can fetch data from /posts endpoint
- [ ] **Test 4.2:** Can fetch data from /users endpoint
- [ ] **Test 4.3:** Can fetch data from /comments endpoint
- [ ] **Test 4.4:** Can fetch data from /albums endpoint
- [ ] **Test 4.5:** Can fetch data from /photos endpoint
- [ ] **Test 4.6:** Can fetch data from /todos endpoint
- [ ] **Test 4.7:** Limit parameter works (try 5, 10, 20)
- [ ] **Test 4.8:** Search parameter filters results

### Data Format Tests

- [ ] **Test 5.1:** Table format displays data correctly
- [ ] **Test 5.2:** Table has correct column headers
- [ ] **Test 5.3:** Table shows all fields from API
- [ ] **Test 5.4:** Time-series format creates chart
- [ ] **Test 5.5:** Time-series has time axis
- [ ] **Test 5.6:** Time-series has value axis
- [ ] **Test 5.7:** Panel title includes "by Yusuf Güçlü"

### Error Handling Tests

- [ ] **Test 6.1:** Invalid API URL shows error
- [ ] **Test 6.2:** Network disconnection shows appropriate error
- [ ] **Test 6.3:** Invalid endpoint shows error
- [ ] **Test 6.4:** Empty response handled gracefully
- [ ] **Test 6.5:** Error messages are user-friendly
- [ ] **Test 6.6:** Errors displayed in panel notices

### AI Features Tests

- [ ] **Test 7.1:** AI Summary generates text
- [ ] **Test 7.2:** AI Summary shows record count
- [ ] **Test 7.3:** AI Summary lists key fields
- [ ] **Test 7.4:** AI Prediction calculates value
- [ ] **Test 7.5:** AI Prediction adds data point to chart
- [ ] **Test 7.6:** AI Anomaly Detection finds outliers
- [ ] **Test 7.7:** AI insights appear in panel notices
- [ ] **Test 7.8:** AI results have 🤖 emoji prefix

### Developer Attribution Tests

- [ ] **Test 8.1:** Name in configuration header
- [ ] **Test 8.2:** Name in query editor banner
- [ ] **Test 8.3:** Name in connection test message
- [ ] **Test 8.4:** Name in panel titles
- [ ] **Test 8.5:** Name in data frame names
- [ ] **Test 8.6:** Name in developer info section

### Performance Tests

- [ ] **Test 9.1:** Query completes in < 5 seconds
- [ ] **Test 9.2:** Large limit (100) loads successfully
- [ ] **Test 9.3:** Multiple panels don't slow down dashboard
- [ ] **Test 9.4:** No memory leaks during usage

---

## 🎥 Video Recording Tools

### Recommended Tools:

1. **OBS Studio** (Free, Open Source)
   - Download: https://obsproject.com/
   - Best for full control and editing

2. **Windows Game Bar** (Built-in Windows)
   - Press `Win + G` to start
   - Quick and easy

3. **Loom** (Free tier available)
   - Browser extension
   - Automatically uploads and shares

4. **ScreenToGif** (Free, Windows)
   - Can create both video and GIF
   - Download: https://www.screentogif.com/

### Recording Settings:

- **Resolution:** 1920x1080 (Full HD)
- **Frame Rate:** 30 FPS minimum
- **Format:** MP4 (H.264)
- **Audio:** Optional, but recommended for narration
- **Duration:** 1-2 minutes (maximum 3 minutes)

---

## 📝 Testing Report Template

```markdown
# Testing Report
## Yusuf Güçlü Data Source Plugin

**Test Date:** [Date]
**Tester:** Yusuf Güçlü
**Grafana Version:** [Version]

### Environment
- Operating System: [OS and version]
- Browser: [Browser and version]
- Node.js Version: [Version]

### Test Results Summary

Total Tests: [X]
Passed: [Y]
Failed: [Z]
Pass Rate: [Y/X * 100]%

### Failed Tests (if any)

[List any failed tests and their details]

### Additional Notes

[Any observations or comments]

### Conclusion

[Overall assessment]
```

---

## 🚀 Quick Testing Workflow

1. **Setup (5 minutes)**
   ```bash
   npm run build
   cp src/plugin.json dist/
   cp -r src/img dist/
   # Copy dist/ to Grafana
   # Restart Grafana
   ```

2. **Basic Functionality (5 minutes)**
   - Add data source
   - Test connection
   - Create panel
   - Fetch data

3. **Feature Testing (10 minutes)**
   - Test all endpoints
   - Try different limits
   - Switch between formats
   - Enable AI features

4. **Screenshot Capture (10 minutes)**
   - Take all 10 screenshots
   - Rename with proper filenames
   - Organize in screenshots/ folder

5. **Video Recording (5 minutes)**
   - Practice demo once
   - Record following the script
   - Review and re-record if needed

6. **Documentation Review (5 minutes)**
   - Verify README completeness
   - Check all features documented
   - Ensure name is visible throughout

**Total Time:** ~40 minutes

---

## ✅ Submission Package

Create a folder structure:

```
yusuf-guclu-datasource-submission/
├── dist/                          # Built plugin
│   ├── module.js
│   ├── module.js.map
│   ├── plugin.json
│   └── img/
│       └── logo.svg
├── screenshots/                   # All 10 screenshots
│   ├── 01-datasource-list.png
│   ├── 02-configuration-editor.png
│   ├── 03-connection-test.png
│   ├── 04-query-editor.png
│   ├── 05-table-view.png
│   ├── 06-timeseries-chart.png
│   ├── 07-ai-summary.png
│   ├── 08-ai-prediction.png
│   ├── 09-error-handling.png
│   └── 10-final-dashboard.png
├── demo-video.mp4                 # Demo video (1-2 min)
├── README.md                      # Installation and documentation
├── TESTING_GUIDE.md               # This file
└── src/                           # Source code (optional)
    ├── datasource.ts
    ├── QueryEditor.tsx
    ├── ConfigEditor.tsx
    ├── types.ts
    ├── module.ts
    └── plugin.json
```

---

## 🎯 Bonus Points Justification

When documenting bonus points, include:

### Data Source Plugin (✅ 100 + bonus)
"This is a data source plugin, which automatically qualifies for bonus points."

### REST API Features (✅ Bonus)
- "Fetches real data from JSONPlaceholder API"
- "Supports 6 different endpoints"
- "Includes query parameters for filtering"

### Data Conversion (✅ Bonus)
- "Converts API responses to Grafana DataFrames"
- "Supports both time-series and table formats"
- "Automatic field type inference"

### Error Handling (✅ Bonus)
- "Comprehensive error handling for network failures"
- "HTTP error codes handled (404, 401, 403)"
- "User-friendly error messages"
- "Error display in panel notices"

### AI Features (✅ WOW Bonus!)
- "AI-powered data analysis"
- "Three analysis types: summary, prediction, anomaly detection"
- "Statistical algorithms for predictions and outliers"
- "AI insights displayed in panel notices"

### Documentation (✅ Bonus)
- "Comprehensive README with installation guide"
- "Detailed testing guide with demo script"
- "Code documentation with comments"
- "Professional project structure"

---

**Good luck with your presentation, Yusuf Güçlü! 🚀**

**Made for Advanced Web Programming Final Project - İstanbul Kültür Üniversitesi 2025**
