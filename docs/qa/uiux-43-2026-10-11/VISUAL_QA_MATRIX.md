# Visual QA matrix

43 references × 2 locales × 5 viewports = 430 captured cases. Dimensions: 360×800, 390×844, 768×1024, 1151×900, 1440×1000. Actual connected Chrome, local application; images are not the conceptual composites.

Result: 420 PASS for the defined render/geometry checks, 10 BLOCKED published detail cases, 0 FAIL. All 430 have settled document containment, matching html language, exactly one document h1 and no build-error UI; open dialogs are within the viewport and their client/scroll widths match. This is not a blanket visual/functionality/accessibility pass. Screenshot review of changed surfaces and interaction tests supplement geometry. Individual action intersections, every keyboard path, screen-reader output, photo variants and physical touch were not exhaustively measured.

The missing published Updates record was tested with an expected 404; it is not counted as a successful published-detail render. Task and goal titles intentionally contain both languages as user-entered content. Finance/Sales preserve honest empty states, not illustrative balances. Print entries cover HTML only.

[430-row CSV](VISUAL_QA_MATRIX.csv) · [structured final measurements](verification/final-matrix.json) · [raw attempts](verification/browser-matrix.json) · [all screenshots](SCREENSHOT_INDEX.md). Raw pass flags measure overflow/build only; final matrix adds heading, locale and dialog containment.
