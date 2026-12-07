# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-system-exploratory.spec.ts >> Full system real-browser exploratory QA >> exercise Settings, notes, events, bills, Rescue and Planning with own records
- Location: e2e/full-system-exploratory.spec.ts:751:7

# Error details

```
Test timeout of 600000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f4e1]:
  - generic [ref=f4e2]:
    - complementary [ref=f4e3]:
      - generic [ref=f4e4]:
        - link "Go to Today" [ref=f4e5] [cursor=pointer]:
          - /url: /today
          - generic [ref=f4e7]:
            - generic [ref=f4e8]: Kemtit
            - generic [ref=f4e9]: Personal OS
        - button "Collapse menu" [expanded] [ref=f4e10]
      - region "Scope" [ref=f4e13]:
        - generic [ref=f4e14]:
          - generic [ref=f4e15]: Scope
          - generic [ref=f4e18]: All
        - generic [ref=f4e19]:
          - link "All" [ref=f4e20] [cursor=pointer]:
            - /url: /today
          - link "Work" [ref=f4e22] [cursor=pointer]:
            - /url: /today?scope=work
          - link "Life" [ref=f4e24] [cursor=pointer]:
            - /url: /today?scope=life
      - generic [ref=f4e26]: Navigate
      - navigation "Main navigation" [ref=f4e29]:
        - generic [ref=f4e30]:
          - link "Today" [ref=f4e33] [cursor=pointer]:
            - /url: /today
          - generic [ref=f4e39]:
            - link "Workspace" [ref=f4e40] [cursor=pointer]:
              - /url: /inbox
            - button "Expand Workspace" [ref=f4e45]
          - generic [ref=f4e49]:
            - link "Plan" [ref=f4e50] [cursor=pointer]:
              - /url: /plan
            - button "Expand Plan" [ref=f4e55]
          - generic [ref=f4e58]:
            - generic [ref=f4e59]:
              - link "Calendar" [ref=f4e60] [cursor=pointer]:
                - /url: /calendar
              - button "Collapse Calendar" [expanded] [ref=f4e65]
            - generic [ref=f4e68]:
              - link "Day" [ref=f4e69] [cursor=pointer]:
                - /url: /calendar?view=day
              - link "Week" [ref=f4e71] [cursor=pointer]:
                - /url: /calendar?view=week
              - link "Month" [ref=f4e73] [cursor=pointer]:
                - /url: /calendar?view=month
          - link "Goals" [ref=f4e77] [cursor=pointer]:
            - /url: /goals
          - link "Finance" [ref=f4e84] [cursor=pointer]:
            - /url: /finance
          - generic [ref=f4e90]:
            - link "Routine" [ref=f4e91] [cursor=pointer]:
              - /url: /life
            - button "Expand Routine" [ref=f4e96]
          - generic [ref=f4e100]:
            - link "Insights" [ref=f4e101] [cursor=pointer]:
              - /url: /insights
            - button "Expand Insights" [ref=f4e106]
      - generic [ref=f4e109]:
        - button "Open add menu" [ref=f4e110]:
          - generic [ref=f4e114]:
            - strong [ref=f4e115]: Quick Capture
            - generic [ref=f4e116]: Type once, then review what Kemtit prepared before saving
          - generic [ref=f4e117]: ⌘K
        - link "Settings" [ref=f4e118] [cursor=pointer]:
          - /url: /settings
        - generic [ref=f4e122]:
          - generic [ref=f4e123]: F
          - generic [ref=f4e124]:
            - paragraph [ref=f4e125]: Full system QA
            - paragraph [ref=f4e126]: Professional / Projects
          - generic "Active" [ref=f4e127]
    - generic [ref=f4e128]:
      - banner [ref=f4e129]:
        - generic [ref=f4e130]:
          - button "Open add menu" [ref=f4e132]:
            - generic [ref=f4e135]: e.g. Send the report tomorrow or exercise every week
            - generic [ref=f4e136]: K
          - generic [ref=f4e139]:
            - button "Notifications" [ref=f4e141]
            - button "User menu" [ref=f4e146]:
              - generic [ref=f4e147]: F
              - generic [ref=f4e148]:
                - generic [ref=f4e149]: Full system QA
                - generic [ref=f4e150]: Professional / Projects
      - main [ref=f4e153]:
        - generic [ref=f4e154]:
          - generic [ref=f4e156]:
            - heading "Calendar events" [level=1] [ref=f4e158]
            - paragraph [ref=f4e159]: Create a Kemtit appointment or choose a connected calendar for a new event.
          - generic [ref=f4e160]:
            - navigation "Date" [ref=f4e162]:
              - link "September 2026" [ref=f4e163] [cursor=pointer]:
                - /url: /calendar/events?date=2026-09-26
                - text: ‹ September 2026
              - generic [ref=f4e164]: October 2026
              - link "November 2026" [ref=f4e165] [cursor=pointer]:
                - /url: /calendar/events?date=2026-11-01
                - text: November 2026 ›
            - link "Calendar" [ref=f4e167] [cursor=pointer]:
              - /url: /calendar?view=month&date=2026-10-08
        - generic [ref=f4e168]:
          - generic [ref=f4e169]:
            - button "Add event" [active] [ref=f4e171]
            - paragraph [ref=f4e172]: No calendar events
          - generic [ref=f4e174]:
            - generic [ref=f4e175]:
              - heading "Add event" [level=2] [ref=f4e176]
              - button "Cancel" [ref=f4e177]
            - generic [ref=f4e178]:
              - text: Save to
              - combobox "Save to" [ref=f4e179]:
                - option "Choose where to save" [disabled] [selected]
                - option "Kemtit only"
            - generic [ref=f4e180]:
              - text: Event name
              - textbox "Event name" [ref=f4e181]
            - generic [ref=f4e182]:
              - checkbox "All day" [checked] [ref=f4e183]
              - text: All day
            - generic [ref=f4e184]:
              - generic [ref=f4e185]:
                - text: Starts on
                - textbox "Starts on" [ref=f4e186]: 2026-10-08
              - generic [ref=f4e187]:
                - text: Last day
                - textbox "Last day" [ref=f4e188]: 2026-10-08
            - paragraph [ref=f4e189]: Times use Asia/Bangkok. The final displayed date is included.
            - generic [ref=f4e192]:
              - checkbox "Blocks availability" [checked] [ref=f4e193]
              - text: Blocks availability
            - button "Save event" [ref=f4e195]
  - region "Notifications alt+T"
  - alert [ref=f4e196]
```