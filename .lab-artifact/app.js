(() => {
  // app/utils/lab-registry.ts
  var LAB_TONES = [
    { id: "blue", label: "Blue", swatch: "linear-gradient(150deg,#2a63cc,#3a95d6)", grain: false },
    { id: "azure", label: "Azure", swatch: "linear-gradient(160deg,#5b9de3,#4f93dd)", grain: false },
    { id: "sky", label: "Sky Glass", swatch: "linear-gradient(120deg,#c3dcf6,#57b2f3)", grain: false },
    { id: "mist", label: "Mist Grain", swatch: "linear-gradient(135deg,#e3ecf8,#7fb0ee)", grain: true },
    { id: "dusk", label: "Dusk Grain", swatch: "linear-gradient(135deg,#2f4f86,#8ba7c7)", grain: true },
    { id: "navy", label: "Navy", swatch: "linear-gradient(135deg,#0b1424,#16336e)", grain: false },
    { id: "white", label: "White", swatch: "#ffffff", grain: false }
  ];
  var TITLE = (d) => ({ key: "title", label: "\uCE74\uB4DC \uC81C\uBAA9", type: "text", default: d });
  var SHOW_TITLE = { key: "showTitle", label: "\uC81C\uBAA9 \uD45C\uC2DC", type: "toggle", default: true };
  var LAB_COMPONENTS = [
    {
      id: "stat-ring",
      name: "Stat Ring",
      nameKo: "\uC9C0\uD45C \uB9C1",
      category: "\uC9C0\uD45C",
      description: "\uD070 \uC22B\uC790 \uD558\uB098\uC640 \uC6D0\uD615 \uADF8\uB798\uD504\uB85C \uC6B4\uC601 \uADFC\uAC70\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. \uC22B\uC790 \uC704\uCE58\xB7\uADF8\uB798\uD504 \uD06C\uB86D\uC744 3\uAC00\uC9C0\uB85C \uBC14\uAFD4 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      version: "v0.3",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 02 \xB7 \uC6B4\uC601 \uC548\uC815\uC131 \uCE74\uB4DC(.mc 384\xD7320)",
      variants: [
        { id: "corner", label: "\uC22B\uC790 \uC0C1\uB2E8 \xB7 \uB9C1 \uD06C\uB86D" },
        { id: "pie", label: "\uD30C\uC774 \uD06C\uB86D \xB7 \uC22B\uC790 \uD558\uB2E8" },
        { id: "center", label: "\uAC00\uC6B4\uB370 \uB9C1(\uC6D0\uC548)" }
      ],
      defaultTone: "blue",
      fields: [
        TITLE("\uC6B4\uC601 \uC548\uC815\uC131"),
        SHOW_TITLE,
        { key: "value", label: "\uC22B\uC790", type: "text", default: "93.3" },
        { key: "unit", label: "\uB2E8\uC704", type: "text", default: "%" },
        { key: "percent", label: "\uADF8\uB798\uD504 \uCC44\uC6C0(%)", type: "number", default: 93.3, min: 0, max: 100 },
        { key: "label", label: "\uC9C0\uD45C\uBA85", type: "text", default: "2009\uB144 \uC5F0\uB3D9 \uACE0\uAC1D \uC720\uC9C0\uC728" },
        { key: "note", label: "\uCD9C\uCC98", type: "text", default: "2026\uB144 11\uC6D4 \uC870\uC0AC \uAE30\uC900" }
      ]
    },
    {
      id: "integration-stack",
      name: "Integration Stack",
      nameKo: "\uC5F0\uB3D9 \uC2A4\uD0DD",
      category: "\uC5F0\uB3D9",
      description: "\uBB38\uC11C\xB7SDK\xB7API \uC5F0\uB3D9 \uC218\uB2E8\uC744 \uCE69\uC73C\uB85C \uBB36\uACE0 \uCF54\uB4DC \uCC3D\uC73C\uB85C \uC5F0\uACB0\uD569\uB2C8\uB2E4. \uAC15\uC870 \uCE69 \uD558\uB098\uB85C \uC2DC\uC120\uC744 \uBAA8\uC74D\uB2C8\uB2E4.",
      version: "v0.3",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 02 \xB7 \uC5F0\uB3D9 \uD3B8\uC758\uC131 \uC774\uBBF8\uC9C0 \uC790\uB9AC(.ph 6:5)",
      variants: [
        { id: "window", label: "\uCE69 + \uCF54\uB4DC \uCC3D" },
        { id: "stack", label: "\uCE69\uB9CC \uAC00\uC6B4\uB370" }
      ],
      defaultTone: "sky",
      fields: [
        TITLE("\uC5F0\uB3D9 \uD3B8\uC758\uC131"),
        SHOW_TITLE,
        { key: "items", label: "\uC5F0\uB3D9 \uC218\uB2E8(\uC27C\uD45C)", type: "text", default: "Docs, OpenAPI, SDK, REST API" },
        { key: "highlight", label: "\uAC15\uC870 \uCE69", type: "text", default: "SDK" },
        { key: "extras", label: "\uBCF4\uC870 \uCE69(\uC27C\uD45C)", type: "text", default: "Sandbox, SOAP API" }
      ]
    },
    {
      id: "cost-bars",
      name: "Cost Bars",
      nameKo: "\uBE44\uC6A9 \uBE44\uAD50 \uB9C9\uB300",
      category: "\uBE44\uC6A9",
      description: "\uBC14\uB85C\uBE4C\uACFC \uD0C0\uC0AC\uC758 \uACE0\uC815\uBE44\uB97C \uB9C9\uB300 \uAE38\uC774\uB85C\uB9CC \uBE44\uAD50\uD569\uB2C8\uB2E4. \uB9C9\uB300 \uAE38\uC774\uB294 \uC5F0\uCD9C\uAC12\uC774\uBA70 \uAE08\uC561 \uC22B\uC790\uB294 \uB123\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      version: "v0.3",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 02 \xB7 \uBE44\uC6A9 \uACBD\uC7C1\uB825 \uCE74\uB4DC(.mc)",
      variants: [
        { id: "panel", label: "\uD770 \uD328\uB110 \uD06C\uB86D" },
        { id: "chips", label: "0\uC6D0 \uCE69(\uC6D0\uC548)" },
        { id: "bare", label: "\uD328\uB110 \uC5C6\uC74C" }
      ],
      defaultTone: "mist",
      fields: [
        TITLE("\uBE44\uC6A9 \uACBD\uC7C1\uB825"),
        SHOW_TITLE,
        { key: "caption", label: "\uD328\uB110 \uBA38\uB9AC\uB9D0", type: "text", default: "\uAE30\uBCF8\uB8CC\xB7\uB3C4\uC785\uBE44\xB7\uC720\uC9C0\uBCF4\uC218\uBE44" },
        { key: "me", label: "\uBC14\uB85C\uBE4C \uB77C\uBCA8", type: "text", default: "\uBC14\uB85C\uBE4C" },
        { key: "meValue", label: "\uBC14\uB85C\uBE4C \uAC12", type: "text", default: "0\uC6D0" },
        { key: "rivals", label: "\uBE44\uAD50 \uB300\uC0C1(\uC27C\uD45C)", type: "text", default: "A\uC0AC, B\uC0AC" },
        { key: "lengths", label: "\uB9C9\uB300 \uAE38\uC774 %(\uC27C\uD45C)", type: "text", default: "29, 57, 100", hint: "\uC5F0\uCD9C \uAE38\uC774 \xB7 \uBC14\uB85C\uBE4C \u2248 A\uC0AC\uC758 1/2 (\uC6D0\uC548 \uACB0\uC815)" },
        { key: "chips", label: "0\uC6D0 \uCE69(\uC27C\uD45C)", type: "text", default: "\uB3C4\uC785\uBE44 0\uC6D0, \uAE30\uBCF8\uB8CC 0\uC6D0, \uC720\uC9C0\uBCF4\uC218\uBE44 0\uC6D0" }
      ]
    },
    {
      id: "code-window",
      name: "Code Window",
      nameKo: "\uCF54\uB4DC \uCC3D",
      category: "\uC5F0\uB3D9",
      description: "\uC2DC\uC791 \uC808\uCC28\xB7\uCF54\uB4DC \uC139\uC158\uC5D0 \uC4F0\uB294 \uC5D0\uB514\uD130 \uCC3D\uC785\uB2C8\uB2E4. \uC5B8\uC5B4 \uD0ED\uACFC \uCF54\uB4DC\uB97C \uC9C1\uC811 \uBC14\uAFD4 \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4(\uC0D8\uD50C \uCF54\uB4DC).",
      version: "v0.2",
      updated: "2026. 12.",
      fits: "API \uC0C1\uD488 04 \uC2DC\uC791 \uC808\uCC28 \xB7 \uCF54\uB4DC / \uBB38\uC11C \uC178",
      variants: [
        { id: "float", label: "\uBC30\uACBD \uC704 \uD06C\uB86D \uCC3D" },
        { id: "full", label: "\uCC3D \uAC00\uB4DD" }
      ],
      defaultTone: "navy",
      fields: [
        TITLE("3\uC904\uB85C \uC2DC\uC791\uD558\uB294 \uC5F0\uB3D9"),
        SHOW_TITLE,
        { key: "tabs", label: "\uC5B8\uC5B4 \uD0ED(\uC27C\uD45C)", type: "text", default: "C#, Java, PHP" },
        { key: "file", label: "\uD30C\uC77C\uBA85", type: "text", default: "IssueTaxInvoice.cs" },
        { key: "code", label: "\uCF54\uB4DC", type: "textarea", default: "// \uC0D8\uD50C \uCF54\uB4DC \xB7 \uC2E4\uC81C SDK \uBA85\uC138\uB85C \uAD50\uCCB4 \uD544\uC694\nvar client = new TaxInvoiceService(CERT_KEY);\nvar result = client.RegistAndIssue(invoice);\nConsole.WriteLine(result); // 1 = \uC131\uACF5" }
      ]
    },
    {
      id: "step-flow",
      name: "Step Flow",
      nameKo: "\uC2DC\uC791 \uC808\uCC28",
      category: "\uD750\uB984",
      description: "\uAC00\uC785\uBD80\uD130 \uC6B4\uC601 \uC804\uD658\uAE4C\uC9C0\uC758 \uB2E8\uACC4\uB97C \uD55C \uC904\uB85C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. \uD604\uC7AC \uB2E8\uACC4 \uAC15\uC870 \uC704\uCE58\uB97C \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      version: "v0.2",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 02-4 \uC2DC\uC791 \uC808\uCC28 \xB7 \uC0C1\uD488 04 \uC2DC\uC791 \uC808\uCC28",
      variants: [
        { id: "row", label: "\uAC00\uB85C \uB178\uB4DC" },
        { id: "column", label: "\uC138\uB85C \uBAA9\uB85D" },
        { id: "cards", label: "\uBC88\uD638 \uCE74\uB4DC" }
      ],
      defaultTone: "white",
      fields: [
        TITLE("\uC2DC\uC791 \uC808\uCC28"),
        { ...SHOW_TITLE, default: false },
        { key: "steps", label: "\uB2E8\uACC4(\uC27C\uD45C)", type: "text", default: "\uD68C\uC6D0\uAC00\uC785, \uC778\uC99D\uD0A4 \uBC1C\uAE09, \uD14C\uC2A4\uD2B8 \uC5F0\uB3D9, \uC6B4\uC601 \uC804\uD658" },
        { key: "active", label: "\uAC15\uC870 \uB2E8\uACC4(1\uBD80\uD130)", type: "number", default: 2, min: 1, max: 8 }
      ]
    },
    {
      id: "metric-grid",
      name: "Metric Grid",
      nameKo: "\uC9C0\uD45C \uBB36\uC74C",
      category: "\uC9C0\uD45C",
      description: '\uC6B4\uC601 \uADDC\uBAA8 \uC9C0\uD45C \uC5EC\uB7EC \uAC1C\uB97C \uACA9\uC790\uB85C \uBB36\uC2B5\uB2C8\uB2E4. \uD55C \uC904\uC5D0 "\uAC12|\uC124\uBA85" \uD615\uC2DD\uC73C\uB85C \uC785\uB825\uD569\uB2C8\uB2E4.',
      version: "v0.2",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 02-1 \uC6B4\uC601 \uC548\uC815\uC131 \xB7 \uC0C1\uD488 01 \uC65C \uBC14\uB85C\uBE4C\uC778\uAC00",
      variants: [
        { id: "grid", label: "2\xD72 \uACA9\uC790" },
        { id: "row", label: "\uAC00\uB85C \uB098\uC5F4" }
      ],
      defaultTone: "navy",
      fields: [
        TITLE("\uC6B4\uC601 \uC548\uC815\uC131"),
        { ...SHOW_TITLE, default: false },
        { key: "metrics", label: "\uC9C0\uD45C(\uC904\uBC14\uAFC8)", type: "textarea", default: "\uC57D 700\uB9CC \uAC74|\uC6D4 \uCC98\uB9AC \uADDC\uBAA8 \xB7 2026 \uC0C1\uBC18\uAE30 \uC6D4\uD3C9\uADE0\n93.3%|2009\uB144 \uC5F0\uB3D9 \uACE0\uAC1D \uC720\uC9C0\uC728\n13\uC885|API \uC0C1\uD488\n2009\uB144|\uC11C\uBE44\uC2A4 \uC2DC\uC791" }
      ]
    },
    {
      id: "proof-card",
      name: "Proof Card",
      nameKo: "\uADFC\uAC70 \uCE74\uB4DC",
      category: "\uADFC\uAC70",
      description: "\uC544\uC774\uCF58\xB7\uC81C\uBAA9\xB7\uC124\uBA85\xB7\uC99D\uAC70 \uCE69\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C4 \uC6B4\uC601 \uADFC\uAC70 \uCE74\uB4DC\uC785\uB2C8\uB2E4. \uC120\uD615/\uC0C1\uC790/\uC720\uB9AC 3\uAC00\uC9C0 \uD45C\uBA74.",
      version: "v0.2",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 02-1 \uADFC\uAC70 4\uBB36\uC74C(.rs-pr) \xB7 \uBCF4\uC548 \uACF5\uD1B5 \uBE14\uB85D(.card)",
      variants: [
        { id: "line", label: "\uC704 \uC120" },
        { id: "boxed", label: "\uC0C1\uC790" },
        { id: "glass", label: "\uC720\uB9AC" }
      ],
      defaultTone: "navy",
      fields: [
        { key: "icon", label: "\uC544\uC774\uCF58", type: "select", default: "cloud", options: iconOptions() },
        { key: "title", label: "\uC81C\uBAA9", type: "text", default: "AWS \uC11C\uC6B8 \uB9AC\uC804 \uC6B4\uC601" },
        { key: "desc", label: "\uC124\uBA85", type: "textarea", default: "\uC678\uBD80\uC5D0\uC11C \uD568\uBD80\uB85C \uC811\uADFC\uD560 \uC218 \uC5C6\uB3C4\uB85D, \uC11C\uBC84\uB97C \uBD84\uB9AC\uB41C \uB0B4\uBD80\uB9DD\uC5D0 \uB450\uACE0 \uC811\uADFC\uC744 \uD1B5\uC81C\uD569\uB2C8\uB2E4." },
        { key: "chip", label: "\uC99D\uAC70 \uCE69", type: "text", default: "AWS \uC11C\uC6B8 \uB9AC\uC804 \xB7 \uB0B4\uBD80\uB9DD \uBD84\uB9AC" }
      ]
    },
    {
      id: "product-card",
      name: "Product Card",
      nameKo: "API \uC0C1\uD488 \uCE74\uB4DC",
      category: "\uC0C1\uD488",
      description: "API \uC0C1\uD488\uC744 \uC544\uC774\uCF58\xB7\uBD84\uB958\xB7\uC774\uB984\xB7\uC124\uBA85\uC73C\uB85C \uC18C\uAC1C\uD569\uB2C8\uB2E4. \uD568\uAED8 \uC4F0\uB294 API \xB7 \uC0C1\uD669\uBCC4 \uCE74\uB4DC\uC5D0 \uC501\uB2C8\uB2E4.",
      version: "v0.2",
      updated: "2026. 12.",
      fits: "\uC0C1\uD488 05 \uD568\uAED8 \uC4F0\uB294 API \xB7 \uBA54\uC778 03 \uC0C1\uD669\uBCC4 \uC194\uB8E8\uC158(.card)",
      variants: [
        { id: "panel", label: "\uD328\uB110" },
        { id: "tile", label: "\uD070 \uC544\uC774\uCF58 \uD0C0\uC77C" }
      ],
      defaultTone: "white",
      fields: [
        { key: "icon", label: "\uC544\uC774\uCF58", type: "select", default: "file-text", options: iconOptions() },
        { key: "category", label: "\uBD84\uB958", type: "text", default: "\uBB38\uC11C \uBC1C\uD589" },
        { key: "name", label: "\uC0C1\uD488\uBA85", type: "text", default: "\uC804\uC790\uC138\uAE08\uACC4\uC0B0\uC11C \uBC1C\uD589" },
        { key: "desc", label: "\uC124\uBA85", type: "textarea", default: "\uBC1C\uD589\xB7\uC804\uC1A1\xB7\uAD6D\uC138\uCCAD \uC2E0\uACE0\uAE4C\uC9C0 \uD55C \uBC88\uC758 \uC5F0\uB3D9\uC73C\uB85C \uCC98\uB9AC\uD569\uB2C8\uB2E4." },
        { key: "tags", label: "\uD0DC\uADF8(\uC27C\uD45C)", type: "text", default: "\uBC1C\uD589\uD615, \uAD6D\uC138\uCCAD \uC804\uC1A1" }
      ]
    },
    {
      id: "monitor-bars",
      name: "Monitor Bars",
      nameKo: "\uBAA8\uB2C8\uD130\uB9C1",
      category: "\uADFC\uAC70",
      description: "\uC2E4\uC2DC\uAC04 \uBAA8\uB2C8\uD130\uB9C1\xB7\uC7A5\uC560 \uB300\uC751 \uD750\uB984\uC744 \uC2DC\uAC01\uD654\uD569\uB2C8\uB2E4. \uB9C9\uB300\uB294 \uC0D8\uD50C \uD328\uD134\uC774\uBA70 \uC218\uCE58\uB97C \uC8FC\uC7A5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
      version: "v0.1",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 02-1 \uC2E4\uC2DC\uAC04 \uBAA8\uB2C8\uD130\uB9C1 \xB7 \uBCF4\uC548 \uBE14\uB85D",
      variants: [
        { id: "bars", label: "\uC0C1\uD0DC \uB9C9\uB300" },
        { id: "flow", label: "\uB300\uC751 \uD750\uB984" }
      ],
      defaultTone: "dusk",
      fields: [
        TITLE("\uC2E4\uC2DC\uAC04 \uBAA8\uB2C8\uD130\uB9C1"),
        SHOW_TITLE,
        { key: "flow", label: "\uB300\uC751 \uD750\uB984(\u2192 \uAD6C\uBD84)", type: "text", default: "\uAC10\uC9C0 \u2192 \uC54C\uB9BC \u2192 \uC6D0\uC778 \uBD84\uC11D \u2192 \uC870\uCE58" },
        { key: "caption", label: "\uCEA1\uC158", type: "text", default: "APM \uBAA8\uB2C8\uD130\uB9C1 \xB7 \uB2F4\uB2F9 \uCC44\uB110 \uC2E4\uC2DC\uAC04 \uC54C\uB9BC" }
      ]
    },
    {
      id: "node-hub",
      name: "Node Hub",
      nameKo: "\uC5F0\uACB0 \uD5C8\uBE0C",
      category: "\uB3C4\uC2DD",
      description: "\uBC14\uB85C\uBE4C API\uB97C \uAC00\uC6B4\uB370 \uB450\uACE0 \uAE30\uAD00\xB7\uCC44\uB110\uC744 \uB178\uB4DC\uB85C \uC5F0\uACB0\uD569\uB2C8\uB2E4. \uD788\uC5B4\uB85C\xB7\uC5F0\uB3D9 \uAD6C\uC870 \uC774\uBBF8\uC9C0 \uC790\uB9AC\uC5D0 \uC501\uB2C8\uB2E4.",
      version: "v0.1",
      updated: "2026. 12.",
      fits: "\uBA54\uC778 01 Hero \uADF8\uB798\uD53D \xB7 \uC194\uB8E8\uC158 \uC5F0\uB3D9 \uAD6C\uC870(.ph)",
      variants: [
        { id: "radial", label: "\uBC29\uC0AC\uD615" },
        { id: "lanes", label: "\uC88C\uC6B0 \uB808\uC778" }
      ],
      defaultTone: "navy",
      fields: [
        TITLE("\uC5F0\uB3D9 \uAD6C\uC870"),
        { ...SHOW_TITLE, default: false },
        { key: "center", label: "\uAC00\uC6B4\uB370 \uB178\uB4DC", type: "text", default: "BAROBILL API" },
        { key: "left", label: "\uC67C\uCABD(\uB808\uC778)", type: "text", default: "ERP, \uD68C\uACC4 SaaS, \uC1FC\uD551\uBAB0" },
        { key: "nodes", label: "\uC5F0\uACB0 \uB300\uC0C1(\uC27C\uD45C)", type: "text", default: "\uAD6D\uC138\uCCAD, \uC740\uD589, \uCE74\uB4DC\uC0AC, \uCE74\uCE74\uC624, \uBB38\uC790, \uD329\uC2A4" }
      ]
    },
    {
      id: "surface",
      name: "Surface",
      nameKo: "\uD45C\uBA74 \xB7 \uBC30\uACBD",
      category: "\uBC30\uACBD",
      description: "\uD1A4\xB7\uADF8\uB808\uC778\xB7\uAD11\uC6D0\uB9CC\uC73C\uB85C \uC774\uB8E8\uC5B4\uC9C4 \uBC30\uACBD \uC7AC\uB8CC\uC785\uB2C8\uB2E4. \uC139\uC158 \uBC30\uACBD\uC774\uB098 \uBE48 \uC774\uBBF8\uC9C0 \uC790\uB9AC\uC758 \uBD84\uC704\uAE30\uB97C \uBA3C\uC800 \uB9DE\uCDB0 \uBCFC \uB54C \uC501\uB2C8\uB2E4.",
      version: "v0.1",
      updated: "2026. 12.",
      fits: "DARK \uC139\uC158 \uBC30\uACBD \xB7 \uD558\uB2E8 CTA \xB7 \uBAA8\uB4E0 \uC774\uBBF8\uC9C0 \uC790\uB9AC",
      variants: [
        { id: "glow", label: "\uAD11\uC6D0" },
        { id: "title", label: "\uC81C\uBAA9 + \uBB38\uC7A5" },
        { id: "plain", label: "\uD1A4\uB9CC" }
      ],
      defaultTone: "dusk",
      fields: [
        TITLE("\uC6B4\uC601 \uC548\uC815\uC131"),
        SHOW_TITLE,
        { key: "text", label: "\uBB38\uC7A5", type: "textarea", default: "\uC5F0\uB3D9 \uD6C4, \uC6B4\uC601\uC740 \uBC14\uB85C\uBE4C\uC774 \uD568\uAED8 \uD569\uB2C8\uB2E4" }
      ]
    }
  ];
  function labComponent(id) {
    return LAB_COMPONENTS.find((c) => c.id === id);
  }
  function labDefaults(id) {
    const def = labComponent(id);
    return Object.fromEntries((def?.fields ?? []).map((f) => [f.key, f.default]));
  }
  function labToneGrain(tone) {
    return LAB_TONES.find((t) => t.id === tone)?.grain ?? false;
  }
  var LAB_ICONS = {
    "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "cloud": '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    "server": '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    "activity": '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    "database": '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    "lock": '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
    "receipt": '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    "credit-card": '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    "landmark": '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="m12 2 8 5H4z"/>',
    "building": '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    "send": '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    "printer": '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    "code": '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    "zap": '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    "repeat": '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    "coins": '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    "bell": '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>'
  };
  function iconOptions() {
    return [
      "shield-check",
      "cloud",
      "server",
      "activity",
      "database",
      "lock",
      "file-text",
      "receipt",
      "credit-card",
      "landmark",
      "building",
      "message-square",
      "send",
      "printer",
      "code",
      "zap",
      "repeat",
      "coins",
      "bell",
      "check"
    ].map((v) => ({ label: v, value: v }));
  }
  function splitList(s) {
    return String(s ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  }

  // lab-artifact/render.js
  var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var icon = (n) => `<svg class="bbl-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LAB_ICONS[n] ?? LAB_ICONS.check}</svg>`;
  var title = (p) => p.showTitle ? `<p class="bbl-title">${esc(p.title)}</p>` : "";
  var pad2 = (i) => String(i + 1).padStart(2, "0");
  var R = {
    "stat-ring"(v, p) {
      const pct = Math.max(0, Math.min(100, Number(p.percent) || 0));
      const C = 2 * Math.PI * 70;
      const dash = `${C * pct / 100} ${C}`;
      const val = `${esc(p.value)}<small>${esc(p.unit)}</small>`;
      if (v === "pie") {
        const r = 80, cx = 100, cy = 100, start = -90 + (100 - pct) * 3.6, end = 270;
        const rad = (a) => a * Math.PI / 180;
        const x1 = cx + r * Math.cos(rad(start)), y1 = cy + r * Math.sin(rad(start));
        const x2 = cx + r * Math.cos(rad(end)), y2 = cy + r * Math.sin(rad(end));
        const d = `M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${end - start > 180 ? 1 : 0} 1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`;
        return `<div class="sr">${title(p)}<p class="sr-label sr-label--top">${esc(p.label)}</p>
        <svg class="sr-pie" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" class="sr-halo"/><path d="${d}" class="sr-pie-fill"/></svg>
        <p class="sr-value sr-value--pie">${val}</p><p class="sr-note sr-note--bl">${esc(p.note)}</p></div>`;
      }
      if (v === "center") {
        return `<div class="sr">${title(p)}<div class="sr-center"><div class="sr-ring-c">
        <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="70" class="sr-track"/><circle cx="100" cy="100" r="70" class="sr-arc" stroke-dasharray="${dash}" transform="rotate(-90 100 100)"/></svg>
        <p class="sr-value sr-value--c">${val}</p></div><p class="sr-foot">${esc(p.label)} <small>\xB7 ${esc(p.note)}</small></p></div></div>`;
      }
      return `<div class="sr">${title(p)}<p class="sr-value sr-value--corner">${val}</p><p class="sr-label">${esc(p.label)}</p>
      <svg class="sr-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" class="sr-halo"/><circle cx="100" cy="100" r="70" class="sr-track"/>
      <circle cx="100" cy="100" r="70" class="sr-arc" stroke-dasharray="${dash}" transform="rotate(-90 100 100)"/><circle cx="100" cy="100" r="47" class="sr-core"/></svg>
      <p class="sr-note sr-note--br">${esc(p.note)}</p></div>`;
    },
    "integration-stack"(v, p) {
      const hi = String(p.highlight ?? "").trim();
      const lines = [[["s", 30], ["l", 22]], [["l", 52, 1]], [["m", 15, 1], ["l", 30]], [["l", 50, 1]], [["s", 26, 2], ["l", 16]], [["l", 34, 2]], [["m", 12, 1]], [["l", 40, 1], ["m", 10]]];
      const chips = splitList(p.items).map((it) => `<span class="is-chip${it === hi ? " is-chip--hi" : ""}">${esc(it)}</span>`).join("");
      const extras = splitList(p.extras);
      const win = lines.map((row) => `<div class="is-line">${row.map((s, j) => `<b class="k-${s[0]}" style="width:${s[1]}%${j === 0 && s[2] ? `;margin-left:${s[2] * 8}%` : ""}"></b>`).join("")}</div>`).join("");
      return `<div class="is">${title(p)}<div class="is-body"><div class="is-col"><div class="is-row"><div class="is-chips">${chips}</div><span class="is-conn"></span></div>
      ${extras.length ? `<div class="is-extra">${extras.map((e) => `<span>${esc(e)}</span>`).join("")}</div>` : ""}</div>
      <div class="is-win"><div class="is-dots"><i></i><i></i><i></i></div>${win}</div></div></div>`;
    },
    "cost-bars"(v, p) {
      const names = [String(p.me), ...splitList(p.rivals)];
      const lens = splitList(p.lengths).map(Number);
      const rows = names.map((n, i) => {
        const len = Math.max(6, Math.min(100, lens[i] ?? 100)), me = i === 0;
        const extra = me && v !== "chips" ? `<em class="cb-val">${esc(p.meValue)}</em>` : me ? `<span class="cb-chips">${splitList(p.chips).map((c) => `<i>${esc(c)}</i>`).join("")}</span>` : "";
        return `<div class="cb-row${me ? " cb-row--me" : ""}"><b class="cb-name">${esc(n)}</b><div class="cb-track"><span class="cb-bar" style="width:${len}%"></span>${extra}</div></div>`;
      }).join("");
      return `<div class="cb">${title(p)}<div class="cb-panel">${v !== "chips" ? `<p class="cb-cap">${esc(p.caption)}</p>` : ""}<div class="cb-rows">${rows}</div></div></div>`;
    },
    "code-window"(v, p) {
      const KW = /\b(var|const|let|new|await|return|function|public|class|import|from|using|if|else|true|false|null)\b/g;
      const code = String(p.code ?? "").split("\n").map((line, i) => {
        const ci = line.indexOf("//");
        const c = ci >= 0 ? line.slice(0, ci) : line, cm = ci >= 0 ? line.slice(ci) : "";
        let h = esc(c).replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;)/g, '<span class="t-s">$1</span>').replace(KW, '<span class="t-k">$1</span>').replace(/\b(\d+)\b/g, '<span class="t-n">$1</span>');
        if (cm) h += `<span class="t-c">${esc(cm)}</span>`;
        return `<li><span class="cw-ln">${i + 1}</span><code>${h || "&nbsp;"}</code></li>`;
      }).join("");
      const tabs = splitList(p.tabs).map((t, i) => `<span class="cw-tab${i === 0 ? " on" : ""}">${esc(t)}</span>`).join("");
      return `<div class="cw">${p.showTitle && v !== "full" ? `<p class="bbl-title">${esc(p.title)}</p>` : ""}<div class="cw-win"><div class="cw-head"><span class="cw-dots"><i></i><i></i><i></i></span>${tabs}<span class="cw-file">${esc(p.file)}</span></div>
      <ol class="cw-code">${code}</ol><span class="cw-badge">\uC0D8\uD50C</span></div></div>`;
    },
    "step-flow"(v, p) {
      const active = Math.max(1, Number(p.active) || 1);
      const steps = splitList(p.steps).map((s, i) => `<li class="sf-step${i + 1 < active ? " done" : ""}${i + 1 === active ? " on" : ""}"><span class="sf-no">${pad2(i)}</span><span class="sf-tx">${esc(s)}</span></li>`).join("");
      return `<div class="sf">${title(p)}<ol class="sf-list">${steps}</ol></div>`;
    },
    "metric-grid"(v, p) {
      const items = String(p.metrics ?? "").split("\n").map((l) => l.split("|")).filter((x) => x[0]?.trim()).map(([a, b]) => `<div class="mg-item"><b>${esc(a.trim())}</b><span>${esc((b ?? "").trim())}</span></div>`).join("");
      return `<div class="mg">${title(p)}<div class="mg-grid">${items}</div></div>`;
    },
    "proof-card"(v, p) {
      return `<div class="pc"><div class="pc-in"><span class="pc-ico">${icon(p.icon)}</span><b class="pc-t">${esc(p.title)}</b><p class="pc-d">${esc(p.desc)}</p>${p.chip ? `<span class="pc-k">${esc(p.chip)}</span>` : ""}</div></div>`;
    },
    "product-card"(v, p) {
      return `<div class="pd"><div class="pd-in"><span class="pd-ico">${icon(p.icon)}</span><span class="pd-cat">${esc(p.category)}</span><b class="pd-name">${esc(p.name)}</b>
      <p class="pd-desc">${esc(p.desc)}</p><span class="pd-tags">${splitList(p.tags).map((t) => `<i>${esc(t)}</i>`).join("")}</span><span class="pd-arrow">\u2192</span></div></div>`;
    },
    "monitor-bars"(v, p) {
      if (v === "flow") {
        const flow = String(p.flow ?? "").split("\u2192").map((s) => s.trim()).filter(Boolean);
        return `<div class="mb">${title(p)}<ol class="mb-flow">${flow.map((f, i) => `<li${i === 0 ? ' class="on"' : ""}><span>${pad2(i)}</span>${esc(f)}</li>`).join("")}</ol></div>`;
      }
      const bars = Array.from({ length: 40 }, (_, i) => {
        const h = Math.min(96, 38 + Math.round(Math.abs(Math.sin(i * 1.7) * 34 + Math.cos(i * 0.6) * 18)));
        return `<i${i === 27 ? ' class="warn"' : ""} style="height:${h}%"></i>`;
      }).join("");
      return `<div class="mb">${title(p)}<div class="mb-chart"><span class="mb-live"><i></i>LIVE</span><div class="mb-bars">${bars}</div><p class="mb-cap">${esc(p.caption)}</p></div></div>`;
    },
    "node-hub"(v, p) {
      const nodes = splitList(p.nodes);
      if (v === "lanes") {
        return `<div class="nh">${title(p)}<div class="nh-lanes"><ul class="nh-side">${splitList(p.left).map((l) => `<li>${esc(l)}</li>`).join("")}</ul><span class="nh-wire"></span>
        <b class="nh-core">${esc(p.center)}</b><span class="nh-wire"></span><ul class="nh-side nh-side--r">${nodes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div></div>`;
      }
      const pos = nodes.map((n, i) => {
        const a = (-90 + 360 / nodes.length * i) * Math.PI / 180;
        return { n, x: 50 + Math.cos(a) * 36, y: 50 + Math.sin(a) * 34 };
      });
      return `<div class="nh">${title(p)}<div class="nh-radial"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pos.map((q) => `<line x1="50" y1="50" x2="${q.x}" y2="${q.y}"/>`).join("")}</svg>
      <span class="nh-orbit"></span><b class="nh-core">${esc(p.center)}</b>${pos.map((q) => `<span class="nh-node" style="left:${q.x}%;top:${q.y}%">${esc(q.n)}</span>`).join("")}</div></div>`;
    },
    "surface"(v, p) {
      return `<div class="sfc">${v === "glow" ? '<span class="sfc-glow"></span>' : ""}${p.showTitle && v !== "plain" ? `<p class="bbl-title">${esc(p.title)}</p>` : ""}${v === "title" ? `<p class="sfc-text">${esc(p.text)}</p>` : ""}</div>`;
    }
  };
  function renderLook(look) {
    const p = { ...labDefaults(look.component), ...look.values || {} };
    const grain = look.grain ?? labToneGrain(look.tone);
    const inner = R[look.component] ? R[look.component](look.variant, p) : `<div class="bbl-missing">\uC54C \uC218 \uC5C6\uB294 \uC870\uAC01</div>`;
    return `<div class="bbl" data-c="${esc(look.component)}" data-v="${esc(look.variant)}" data-tone="${esc(look.tone)}" data-grain="${grain ? 1 : 0}" style="--bbl-r:${Number(look.radius) || 0}px">${inner}</div>`;
  }
  function thumb(look, bw = 384, bh = 320) {
    return `<div class="lab-thumb" data-bw="${bw}" data-bh="${bh}"><div class="lab-thumb-in" style="width:${bw}px;height:${bh}px;opacity:0">${renderLook(look)}</div></div>`;
  }
  var ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver((entries) => {
    for (const e of entries) fitOne(e.target);
  }) : null;
  function fitOne(el) {
    const bw = +el.dataset.bw, bh = +el.dataset.bh, w = el.clientWidth, h = el.clientHeight || Infinity;
    const s = w ? Math.min(w / bw, h / bh) : 0;
    const inn = el.firstElementChild;
    if (inn) {
      inn.style.transform = `translate(-50%,-50%) scale(${s})`;
      inn.style.opacity = s ? 1 : 0;
    }
  }
  function fitThumbs(root) {
    root.querySelectorAll(".lab-thumb").forEach((el) => {
      if (!el.__fit) {
        el.__fit = 1;
        ro?.observe(el);
      }
      fitOne(el);
    });
  }

  // lab-artifact/app.js
  var KEY = "bbl-lab-v1";
  var S = (() => {
    const empty = { version: 1, assignments: {}, presets: [] };
    try {
      return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch {
      return empty;
    }
  })();
  var saveT;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(S));
      } catch {
      }
    }, 150);
  }
  var clone = (o) => JSON.parse(JSON.stringify(o));
  function newLook(id, over = {}) {
    const d = labComponent(id);
    return { component: id, variant: d?.variants[0]?.id ?? "", tone: d?.defaultTone ?? "blue", grain: null, radius: 8, values: { ...labDefaults(id) }, ...over };
  }
  var lookOf = (a) => ({ component: a.component, variant: a.variant, tone: a.tone, grain: a.grain, radius: a.radius, values: clone(a.values || {}) });
  var $ = (s, r = document) => r.querySelector(s);
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t.__t);
    t.__t = setTimeout(() => t.hidden = true, 2400);
  }
  function editorHTML(look) {
    const d = labComponent(look.component);
    if (!d) return "";
    const grain = look.grain ?? labToneGrain(look.tone);
    const fields = d.fields.map((f) => {
      const val = look.values[f.key] ?? f.default;
      if (f.type === "toggle") return `<label class="ed-toggle"><input type="checkbox" data-f="${f.key}" data-t="toggle" ${val ? "checked" : ""}> ${esc(f.label)}</label>`;
      let input;
      if (f.type === "textarea") input = `<textarea class="vtextarea" data-f="${f.key}">${esc(val)}</textarea>`;
      else if (f.type === "select") input = `<select class="vselect" data-f="${f.key}">${f.options.map((o) => `<option value="${esc(o.value)}" ${o.value === val ? "selected" : ""}>${esc(o.label)}</option>`).join("")}</select>`;
      else input = `<input class="vinput" ${f.type === "number" ? `type="number" step="0.1" data-t="number"` : 'type="text"'} data-f="${f.key}" value="${esc(val)}">`;
      return `<div><label class="vlabel">${esc(f.label)}</label>${input}${f.hint ? `<p class="vhint">${esc(f.hint)}</p>` : ""}</div>`;
    }).join("");
    return `<div class="ed-fields">
    <div><span class="vlabel">Variant</span><div class="ed-flex">${d.variants.map((v) => `<button type="button" class="vchip ${look.variant === v.id ? "on" : ""}" data-variant="${v.id}">${esc(v.label)}</button>`).join("")}</div></div>
    <div><span class="vlabel">Tone</span><div class="ed-swatches">${LAB_TONES.map((t) => `<button type="button" class="ed-sw ${look.tone === t.id ? "on" : ""}" data-tone="${t.id}" style="background:${t.swatch}" title="${t.label}" aria-label="\uD1A4 ${t.label}"></button>`).join("")}</div>
      <div class="ed-flex" style="margin-top:10px;align-items:center;gap:16px"><label class="ed-toggle"><input type="checkbox" data-grain ${grain ? "checked" : ""}> \uADF8\uB808\uC778</label>
      <label class="ed-toggle" style="flex:1">\uB77C\uC6B4\uB4DC <span data-rv>${look.radius}</span><input class="ed-range" type="range" min="0" max="24" step="2" value="${look.radius}" data-radius></label></div></div>
    <hr class="vrule" style="margin:4px 0">${fields}</div>`;
  }
  function mountEditor(box, getLook, onChange) {
    const draw = () => {
      box.innerHTML = editorHTML(getLook());
    };
    draw();
    box.oninput = (e) => {
      const t = e.target, look = getLook();
      if (t.dataset.f) {
        const v = t.dataset.t === "toggle" ? t.checked : t.dataset.t === "number" ? Number(t.value) : t.value;
        look.values = { ...look.values, [t.dataset.f]: v };
      } else if ("radius" in t.dataset) {
        look.radius = Number(t.value);
        box.querySelector("[data-rv]").textContent = t.value;
      } else if ("grain" in t.dataset) look.grain = t.checked;
      onChange();
    };
    box.onchange = box.oninput;
    box.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const look = getLook();
      if (b.dataset.variant) look.variant = b.dataset.variant;
      else if (b.dataset.tone) {
        look.tone = b.dataset.tone;
        look.grain = null;
      } else return;
      draw();
      onChange();
    };
    return draw;
  }
  var CANDIDATES = ".mc, .ph, .card, .rs-pr, .rs-bm, .step, .rimg, .slot, .band";
  var IFRAME_CSS = `
html.bbl-pick .sec > .body, html.bbl-pick .sec > .body * { cursor: crosshair !important; }
.bbl-hover { outline: 2px dashed #3b72ff !important; outline-offset: -2px !important; }
.bbl-sel { outline: 3px solid #ff5a36 !important; outline-offset: 1px !important; }
.bbl-rel { position: relative !important; } .bbl-ib { display: inline-block !important; }
html:not(.bbl-wire) .bbl-host { color: transparent !important; background: none !important; border-color: transparent !important; box-shadow: none !important; }
html:not(.bbl-wire) .bbl-host > :not(.bbl-mount) { visibility: hidden !important; }
html:not(.bbl-wire) .bbl-host::before, html:not(.bbl-wire) .bbl-host::after { visibility: hidden !important; }
html.bbl-wire .bbl-mount { display: none !important; }
.bbl-mount { position: absolute; inset: 0; z-index: 3; display: block; }`;
  var CSS_URL = new URL("design-components.css", location.href).href;
  var W = { wfReady: false, wfInfo: null, doc: null, pick: false, view: "design", selected: null, hover: null, mounts: /* @__PURE__ */ new Map(), pages: [], current: "", natW: 1828, missing: /* @__PURE__ */ new Set(), stale: /* @__PURE__ */ new Set() };
  var kids = (n) => Array.from(n.children).filter((c) => !c.classList.contains("bbl-mount"));
  function pathOf(el) {
    const page = el.closest(".page");
    if (!page?.id) return null;
    const idx = [];
    let n = el;
    while (n && n !== page) {
      const p = n.parentElement;
      if (!p) return null;
      idx.unshift(kids(p).indexOf(n));
      n = p;
    }
    return `${page.id}:${idx.join(".")}`;
  }
  function resolve(key) {
    if (!W.doc) return null;
    const [pid, path = ""] = key.split(":");
    let n = W.doc.getElementById(pid);
    for (const i of path.split(".").filter(Boolean).map(Number)) {
      if (!n) return null;
      n = kids(n)[i];
    }
    return n || null;
  }
  function fingerprintOf(el) {
    const cls = Array.from(el.classList).filter((c) => !c.startsWith("bbl-")).sort().join(".");
    const txt = Array.from(el.childNodes).filter((n) => !(n.nodeType === 1 && n.classList.contains("bbl-mount"))).map((n) => n.textContent || "").join(" ").replace(/\s+/g, " ").trim().slice(0, 24);
    return `${el.tagName.toLowerCase()}.${cls}|${txt}`;
  }
  var clean = (s) => (s || "").replace(/\s+/g, " ").trim();
  function describe(el) {
    const key = pathOf(el);
    if (!key) return null;
    const page = el.closest(".page"), r = el.getBoundingClientRect();
    const cls = Array.from(el.classList).filter((c) => !c.startsWith("bbl-"));
    const dim = el.getAttribute("data-dim"), text = clean(el.textContent).slice(0, 28);
    return {
      key,
      pageId: page.id,
      pageTitle: clean(page.querySelector(".page-title h2")?.textContent) || page.id,
      section: clean(el.closest(".sec")?.querySelector(".sec-name")?.textContent),
      label: `${cls.length ? "." + cls.join(".") : el.tagName.toLowerCase()}${dim ? ` \xB7 ${dim}` : text ? ` \xB7 \u201C${text}\u201D` : ""}`,
      fingerprint: fingerprintOf(el),
      size: `${Math.round(r.width)}\xD7${Math.round(r.height)}`
    };
  }
  function preferOuter(c) {
    let cur = c;
    for (let i = 0; i < 3; i++) {
      const up = cur.parentElement?.closest(CANDIDATES);
      if (!up || !up.closest(".sec > .body") || up.matches(".rs-bm, .band")) break;
      const a = cur.getBoundingClientRect(), b = up.getBoundingClientRect();
      if (b.width * b.height > a.width * a.height * 1.6) break;
      cur = up;
    }
    return cur;
  }
  function findTarget(t, deepest) {
    if (!t || t.nodeType !== 1 || !t.closest(".sec > .body")) return null;
    const m = t.closest(".bbl-mount");
    if (m?.parentElement) return m.parentElement;
    const c = t.closest(CANDIDATES);
    if (c && c.closest(".sec > .body")) {
      const r = c.getBoundingClientRect();
      if (r.width >= 48 && r.height >= 32) return deepest ? c : preferOuter(c);
    }
    let el = t;
    while (el && !el.classList.contains("body")) {
      const r = el.getBoundingClientRect();
      if (r.width >= 64 && r.height >= 40) return el;
      el = el.parentElement;
    }
    return null;
  }
  function setHover(el) {
    if (W.hover === el) return;
    W.hover?.classList.remove("bbl-hover");
    W.hover = el;
    el?.classList.add("bbl-hover");
  }
  function selectEl(el, scroll) {
    W.doc?.querySelectorAll(".bbl-sel").forEach((n) => n.classList.remove("bbl-sel"));
    W.selected = el ? describe(el) : null;
    if (el) {
      el.classList.add("bbl-sel");
      if (scroll) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    drawInspector();
  }
  function mountSlot(key) {
    const a = S.assignments[key];
    if (!W.doc || W.mounts.has(key) || !a) return;
    const host = resolve(key);
    if (!host) {
      W.missing.add(key);
      return;
    }
    if (fingerprintOf(host) !== a.fingerprint) W.stale.add(key);
    const cs = W.doc.defaultView.getComputedStyle(host);
    host.classList.add("bbl-host");
    if (cs.position === "static") host.classList.add("bbl-rel");
    if (cs.display === "inline") host.classList.add("bbl-ib");
    const el = W.doc.createElement("div");
    el.className = "bbl-mount";
    host.appendChild(el);
    const root = el.attachShadow({ mode: "open" });
    root.innerHTML = `<link rel="stylesheet" href="${CSS_URL}"><div class="box" style="position:absolute;inset:0"></div>`;
    W.mounts.set(key, { host, el, box: root.querySelector(".box") });
    paintSlot(key);
  }
  function paintSlot(key) {
    const m = W.mounts.get(key), a = S.assignments[key];
    if (m && a) m.box.innerHTML = renderLook(a);
  }
  function unmountSlot(key) {
    const m = W.mounts.get(key);
    if (!m) return;
    m.el.remove();
    m.host.classList.remove("bbl-host", "bbl-rel", "bbl-ib");
    W.mounts.delete(key);
  }
  function syncSlots() {
    if (!W.doc) return;
    for (const k of [...W.mounts.keys()]) if (!S.assignments[k]) unmountSlot(k);
    for (const k of [...W.missing]) if (!S.assignments[k]) W.missing.delete(k);
    for (const k of [...W.stale]) if (!S.assignments[k]) W.stale.delete(k);
    for (const k of Object.keys(S.assignments)) mountSlot(k);
    drawBar();
    drawPages();
  }
  function setPick(v) {
    W.pick = v;
    W.doc?.documentElement.classList.toggle("bbl-pick", v);
    if (!v) setHover(null);
    $("#pickhint").hidden = !v;
    drawBar();
  }
  function setView(v) {
    W.view = v;
    W.doc?.documentElement.classList.toggle("bbl-wire", v === "wire");
    drawBar();
  }
  var zoom = "fit";
  function layoutFrame() {
    const stage = $("#stage"), f = $("#wf");
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const s = zoom === "fit" && sw ? Math.min(1, sw / W.natW) : 1;
    f.style.width = `${W.natW}px`;
    f.style.height = `${Math.max(400, sh / s)}px`;
    f.style.transform = `scale(${s})`;
    stage.classList.toggle("zoom100", zoom === "100");
  }
  function onFrameLoad() {
    if (!W.wfReady) return;
    const doc = $("#wf").contentDocument;
    if (!doc) {
      $("#loading").textContent = "\uC640\uC774\uC5B4\uD504\uB808\uC784\uC5D0 \uC811\uADFC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4";
      return;
    }
    W.doc = doc;
    const st = doc.createElement("style");
    st.textContent = IFRAME_CSS;
    doc.head.appendChild(st);
    for (const href of ["https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css", CSS_URL]) {
      const l = doc.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      doc.head.appendChild(l);
    }
    doc.addEventListener("mouseover", (e) => {
      if (W.pick) setHover(findTarget(e.target, e.shiftKey));
    }, true);
    doc.addEventListener("click", (e) => {
      if (!W.pick && !e.altKey) return;
      const t = findTarget(e.target, e.shiftKey);
      if (!t) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      selectEl(t);
    }, true);
    doc.addEventListener("keydown", keys);
    doc.defaultView.addEventListener("scroll", trackScroll, { passive: true });
    new doc.defaultView.ResizeObserver(() => {
      W.natW = Math.max(doc.documentElement.scrollWidth, 1024);
      layoutFrame();
    }).observe(doc.documentElement);
    W.pages = Array.from(doc.querySelectorAll(".page")).filter((p) => p.id).map((p) => ({ id: p.id, title: clean(p.querySelector(".page-title h2")?.textContent) || p.id }));
    W.mounts.clear();
    W.missing.clear();
    W.stale.clear();
    doc.documentElement.classList.toggle("bbl-wire", W.view === "wire");
    W.natW = Math.max(doc.documentElement.scrollWidth, 1024);
    layoutFrame();
    syncSlots();
    trackScroll();
    $("#loading").hidden = true;
  }
  function trackScroll() {
    if (!W.doc) return;
    let cur = W.pages[0]?.id ?? "";
    for (const p of W.pages) {
      const el = W.doc.getElementById(p.id);
      if (el && el.getBoundingClientRect().top < 160) cur = p.id;
    }
    if (cur !== W.current) {
      W.current = cur;
      drawPages();
      if (!W.selected) drawInspector();
    }
  }
  function keys(e) {
    if (e.target.closest?.("input, textarea, select")) return;
    if (e.key === "Escape") {
      setPick(false);
    }
    if (e.key === "s" || e.key === "S") setPick(!W.pick);
  }
  function counts() {
    const m = {};
    for (const a of Object.values(S.assignments)) m[a.pageId] = (m[a.pageId] || 0) + 1;
    return m;
  }
  function drawBar() {
    $("#m-browse").classList.toggle("on", !W.pick);
    $("#m-pick").classList.toggle("on", W.pick);
    $("#v-design").classList.toggle("on", W.view === "design");
    $("#v-wire").classList.toggle("on", W.view === "wire");
    $("#z-fit").classList.toggle("on", zoom === "fit");
    $("#z-100").classList.toggle("on", zoom === "100");
    const miss = W.missing.size, stale = W.stale.size;
    $("#warn").innerHTML = `${miss ? `<span class="vtag vtag--hot" title="\uD654\uBA74\uC124\uACC4\uC11C\uAC00 \uBC14\uB00C\uC5B4 \uC704\uCE58\uB97C \uCC3E\uC9C0 \uBABB\uD55C \uBC30\uCE58">\uC704\uCE58 \uC5C6\uC74C ${miss}</span>` : ""}${stale ? `<span class="vtag vtag--hot" title="\uAC19\uC740 \uC704\uCE58\uC9C0\uB9CC \uC6D0\uBCF8 \uB0B4\uC6A9\uC774 \uB2EC\uB77C\uC9C4 \uBC30\uCE58">\uD655\uC778 \uD544\uC694 ${stale}</span>` : ""}`;
    $("#stat").textContent = `\uBC30\uCE58 ${Object.keys(S.assignments).length} \xB7 \uC870\uD569 ${S.presets.length} \xB7 \uC870\uAC01 ${LAB_COMPONENTS.length}`;
  }
  function drawPages() {
    const c = counts();
    $("#pages").innerHTML = `<h4>Pages \xB7 ${W.pages.length}</h4>` + W.pages.map((p) => `<button type="button" class="ws-page ${W.current === p.id ? "on" : ""}" data-page="${p.id}"><span>${esc(p.title)}</span>${c[p.id] ? `<span class="n">${c[p.id]}</span>` : ""}</button>`).join("");
  }
  var pickerTab = "components";
  function drawInspector() {
    const box = $("#insp");
    const s = W.selected;
    if (!s) {
      const list = Object.values(S.assignments).filter((a2) => a2.pageId === W.current);
      box.innerHTML = `<div class="insp-sec ws-empty"><span class="vlabel" style="margin:0">How to</span><h3>\uC640\uC774\uC5B4\uD504\uB808\uC784\uC5D0 \uB514\uC790\uC778 \uC785\uD788\uAE30</h3>
      <ol class="ws-steps"><li>\uC67C\uCABD \uD398\uC774\uC9C0 \uBAA9\uB85D\uC774\uB098 \uC640\uC774\uC5B4\uD504\uB808\uC784 \uC0C1\uB2E8 \uBA54\uB274\uB85C \uD654\uBA74\uC744 \uCC3E\uC2B5\uB2C8\uB2E4. \uD0D0\uC0C9 \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uC6D0\uBCF8\uC758 \uCEE8\uC149 A/B \xB7 \uD654\uBA74 \uD3ED \xB7 \uC548 \uC804\uD658 \xB7 \uBA54\uAC00\uBA54\uB274\uAC00 \uADF8\uB300\uB85C \uB3D9\uC791\uD569\uB2C8\uB2E4.</li>
      <li><span><span class="kbd">S</span> \uB610\uB294 \u2018\uC2AC\uB86F \uC120\uD0DD\u2019\uC744 \uCF1C\uACE0 \uC774\uBBF8\uC9C0\xB7\uCE74\uB4DC \uC790\uB9AC\uB97C \uB204\uB985\uB2C8\uB2E4. \uD0D0\uC0C9 \uC911\uC5D0\uB3C4 <span class="kbd">Alt</span>+\uD074\uB9AD\uC73C\uB85C \uBC14\uB85C \uACE0\uB97C \uC218 \uC788\uACE0, <span class="kbd">Shift</span>+\uD074\uB9AD\uC740 \uAC00\uC7A5 \uC548\uCABD \uC694\uC18C\uB97C, \u2018\uC0C1\uC704 \u2191\u2019\uB294 \uBC14\uAE65 \uC694\uC18C\uB97C \uACE0\uB985\uB2C8\uB2E4.</span></li>
      <li>\uC624\uB978\uCABD\uC5D0\uC11C \uC870\uAC01\uC744 \uACE0\uB974\uACE0 \uBCC0\uD615\xB7\uD1A4\xB7\uBB38\uAD6C\uB97C \uB2E4\uB4EC\uC2B5\uB2C8\uB2E4. \uBC14\uB010 \uB0B4\uC6A9\uC740 \uC640\uC774\uC5B4\uD504\uB808\uC784\uC5D0 \uBC14\uB85C \uBC18\uC601\uB429\uB2C8\uB2E4.</li>
      <li>\u2018\uC640\uC774\uC5B4 \uC6D0\uBCF8\u2019\uC73C\uB85C \uC6D0\uC548\uACFC \uBE44\uAD50\uD558\uACE0, Board\uC5D0\uC11C \uC804\uCCB4 \uBC30\uCE58\uB97C \uAC80\uD1A0\xB7\uACF5\uC720\uD569\uB2C8\uB2E4.</li></ol></div>
      <div class="insp-sec"><span class="vlabel">\uC774 \uD398\uC774\uC9C0\uC758 \uBC30\uCE58</span>${list.length ? "" : "<p>\uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4. \uBA54\uC778 \u201802 \uC65C \uBC14\uB85C\uBE4C\uC778\uAC00\u2019 \uCE74\uB4DC 3\uAC1C\uBD80\uD130 \uC2DC\uC791\uD574 \uBCF4\uC138\uC694.</p>"}
      <div class="ws-list">${list.map((a2) => `<button type="button" class="ws-li" data-goslot="${esc(a2.key)}"><span class="sw">${thumb(a2)}</span><span>${esc(labComponent(a2.component)?.nameKo)}<br><small style="color:var(--vdl-500)">${esc(a2.section)}</small></span></button>`).join("")}</div></div>`;
      fitThumbs(box);
      return;
    }
    const a = S.assignments[s.key];
    const d = a && labComponent(a.component);
    const tiles = pickerTab === "components" ? `<div class="insp-tiles">${LAB_COMPONENTS.map((c) => `<button type="button" class="insp-tile ${a?.component === c.id ? "on" : ""}" data-place="${c.id}"><div class="t">${thumb(newLook(c.id))}</div><span>${esc(c.nameKo)}</span></button>`).join("")}</div>` : `${S.presets.length ? "" : "<p>\uC544\uC9C1 \uC800\uC7A5\uD55C \uC870\uD569\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC870\uAC01\uC744 \uB2E4\uB4EC\uACE0 \u2018\uC870\uD569 \uC800\uC7A5\u2019\uC744 \uB204\uB974\uC138\uC694.</p>"}<div class="insp-tiles">${S.presets.map((pr) => `<button type="button" class="insp-tile" data-preset="${pr.id}"><div class="t">${thumb(pr)}</div><span>${esc(pr.name)}</span></button>`).join("")}</div>`;
    box.innerHTML = `<div class="insp-sec"><div class="ed-flex" style="justify-content:space-between;align-items:center"><span class="vlabel" style="margin:0">Selected slot</span>
      <span class="ed-flex"><button type="button" class="vbtn vbtn--sm" data-act="parent" title="\uD55C \uB2E8\uACC4 \uBC14\uAE65 \uC694\uC18C \uC120\uD0DD">\uC0C1\uC704 \u2191</button><button type="button" class="vbtn vbtn--sm vbtn--ghost" data-act="deselect" aria-label="\uC120\uD0DD \uD574\uC81C">\u2715</button></span></div>
      <h3 style="margin-top:10px">${esc(s.pageTitle)}</h3><p>${esc(s.section || "\uC139\uC158 \uC774\uB984 \uC5C6\uC74C")}</p><p class="insp-crumb" style="margin-top:8px">${esc(s.label)}</p><p class="insp-crumb">${esc(s.size)} \xB7 ${esc(s.key)}</p></div>
    ${a ? `<div class="insp-sec"><div class="ed-flex" style="justify-content:space-between;align-items:center;margin-bottom:12px"><h3>${esc(d?.nameKo)} <small style="color:var(--vdl-400);font-weight:500">${esc(d?.name)}</small></h3><a href="#c-${a.component}" class="vtag">\uC0AC\uC804 \u2197</a></div>
      <div id="insp-ed"></div>
      <div class="ed-flex" style="margin-top:16px"><input class="vinput" id="pr-name" placeholder="\uC870\uD569 \uC774\uB984" style="flex:1;min-width:120px"><button type="button" class="vbtn vbtn--sm" data-act="save-preset">\uC870\uD569 \uC800\uC7A5</button><button type="button" class="vbtn vbtn--sm" data-act="unassign">\uBC30\uCE58 \uD574\uC81C</button></div></div>` : ""}
    <div class="insp-sec"><div class="ed-flex" style="justify-content:space-between;align-items:center;margin-bottom:12px"><span class="vlabel" style="margin:0">${a ? "\uC870\uAC01 \uBC14\uAFB8\uAE30" : "\uC774 \uC790\uB9AC\uC5D0 \uB123\uC744 \uC870\uAC01"}</span>
      <div class="vseg"><button type="button" class="${pickerTab === "components" ? "on" : ""}" data-tab="components">\uC870\uAC01</button><button type="button" class="${pickerTab === "presets" ? "on" : ""}" data-tab="presets">\uC870\uD569 ${S.presets.length}</button></div></div>${tiles}</div>`;
    if (a) mountEditor($("#insp-ed"), () => S.assignments[s.key], () => {
      S.assignments[s.key].updatedAt = Date.now();
      paintSlot(s.key);
      save();
    });
    fitThumbs(box);
  }
  function place(look) {
    const s = W.selected;
    if (!s) return;
    const { key, pageId, pageTitle, section, label, fingerprint, size } = s;
    S.assignments[key] = { key, pageId, pageTitle, section, label, fingerprint, size, ...clone(look), updatedAt: Date.now() };
    W.stale.delete(key);
    unmountSlot(key);
    syncSlots();
    save();
    drawInspector();
  }
  function dictCard(d) {
    return `<a href="#c-${d.id}" class="dict-card"><div class="dict-card-thumb">${thumb(newLook(d.id), 560, 315)}</div><div class="dict-card-content">
    <span class="dict-meta"><span>${esc(d.updated)}</span><span>${esc(d.category)} \xB7 ${d.variants.length} Variants \xB7 7 Tones</span></span>
    <h3 class="dict-title">${esc(d.name)}<small>${esc(d.nameKo)}</small></h3><p class="dict-desc">${esc(d.description)}</p>
    <div class="dict-foot"><span class="dict-ver">${esc(d.version)}</span><span class="dict-arrow">\u2192</span></div></div></a>`;
  }
  function drawDictionary() {
    $("#dict-grid").innerHTML = LAB_COMPONENTS.map(dictCard).join("");
    const ps = $("#presets");
    ps.hidden = !S.presets.length;
    $("#preset-grid").innerHTML = S.presets.map((pr) => `<div class="dict-card"><div class="dict-card-thumb">${thumb(pr, 560, 315)}</div><div class="dict-card-content">
    <span class="dict-meta">${esc(labComponent(pr.component)?.name)} \xB7 ${esc(pr.variant)} \xB7 ${esc(pr.tone)}</span><h3 class="dict-title">${esc(pr.name)}</h3>
    <div class="dict-foot"><a href="#c-${pr.component}" data-edit-preset="${pr.id}" class="vbtn vbtn--sm">\uD3B8\uC9D1</a><button type="button" class="vbtn vbtn--sm vbtn--ghost" data-del-preset="${pr.id}">\uC0AD\uC81C</button></div></div></div>`).join("");
    fitThumbs($("#dictionary"));
    fitThumbs(ps);
  }
  function savePreset(name, look) {
    S.presets.unshift({ id: `pr_${Date.now().toString(36)}`, name: name || `${labComponent(look.component)?.nameKo} \xB7 ${look.tone}`, createdAt: Date.now(), ...clone(look) });
    save();
    drawDictionary();
    drawBar();
  }
  var FRAMES = [
    { id: "card", label: "\uCE74\uB4DC 384\xD7320 (\uBA54\uC778 02)", w: 384, h: 320 },
    { id: "ph", label: "\uC774\uBBF8\uC9C0 6:5 \xB7 480\xD7400", w: 480, h: 400 },
    { id: "wide", label: "\uC774\uBBF8\uC9C0 2:1 \xB7 560\xD7280", w: 560, h: 280 },
    { id: "proof", label: "\uADFC\uAC70 280\xD7216", w: 280, h: 216 },
    { id: "hero", label: "\uD788\uC5B4\uB85C 16:9 \xB7 640\xD7360", w: 640, h: 360 }
  ];
  var D = { id: "", look: null, frame: "card", pendingPreset: null };
  function openDetail(id) {
    const d = labComponent(id);
    if (!d) return false;
    if (D.id !== id || D.pendingPreset) {
      const pr = S.presets.find((p) => p.id === D.pendingPreset);
      D.look = pr ? lookOf(pr) : newLook(id);
      D.pendingPreset = null;
    }
    D.id = id;
    $("#cd-eyebrow").textContent = `Dictionary \xB7 ${d.category}`;
    $("#cd-title").textContent = d.name;
    $("#cd-lead").textContent = `${d.nameKo} \u2014 ${d.description}`;
    $("#cd-fits").textContent = `\uC8FC\uB85C \uC4F0\uB294 \uC790\uB9AC: ${d.fits} \xB7 ${d.version}`;
    mountEditor($("#cd-ed"), () => D.look, () => drawDetailPreview(false));
    drawDetailPreview(true);
    return true;
  }
  function drawDetailPreview(full) {
    const d = labComponent(D.id), fr = FRAMES.find((f) => f.id === D.frame);
    $("#cd-frames").innerHTML = FRAMES.map((f) => `<button type="button" class="vchip ${f.id === D.frame ? "on" : ""}" data-frame="${f.id}">${f.label}</button>`).join("");
    $("#cd-stage").innerHTML = `<div class="cd-frame" style="width:${fr.w}px;height:${fr.h}px">${renderLook(D.look)}</div>`;
    const cell = (look, label, on, attr) => `<button type="button" class="cd-cell ${on ? "on" : ""}" ${attr}><div class="t">${thumb(look)}</div><span>${esc(label)}</span></button>`;
    $("#cd-variants").innerHTML = d.variants.map((v) => cell({ ...D.look, variant: v.id }, v.label, D.look.variant === v.id, `data-variant="${v.id}"`)).join("");
    $("#cd-tones").innerHTML = LAB_TONES.map((t) => cell({ ...D.look, tone: t.id, grain: null }, t.label, D.look.tone === t.id, `data-tone="${t.id}"`)).join("");
    const mine = S.presets.filter((p) => p.component === D.id);
    $("#cd-mine-wrap").hidden = !mine.length;
    $("#cd-mine").innerHTML = mine.map((p) => cell(p, p.name, false, `data-load="${p.id}"`)).join("");
    fitThumbs($("#view-detail"));
  }
  function drawBoard() {
    const list = Object.values(S.assignments).sort((a, b) => a.key.localeCompare(b.key, void 0, { numeric: true }));
    const groups = /* @__PURE__ */ new Map();
    for (const a of list) {
      if (!groups.has(a.pageId)) groups.set(a.pageId, { title: a.pageTitle, items: [] });
      groups.get(a.pageId).items.push(a);
    }
    $("#bd-empty").hidden = !!list.length;
    $("#bd-groups").innerHTML = [...groups.values()].map((g) => `<div class="bd-page"><h3>${esc(g.title)} <span class="vtag">${g.items.length}</span></h3><div class="bd-items">${g.items.map((a) => {
      const d = labComponent(a.component);
      return `<div class="bd-item"><div class="t">${thumb(a)}</div><div class="c"><b>${esc(d?.nameKo)} \xB7 ${esc(d?.variants.find((v) => v.id === a.variant)?.label)}</b><span>${esc(a.section)}</span>
      <span class="insp-crumb">${esc(a.label)}</span><span class="insp-crumb">${esc(a.size)} \xB7 ${esc(a.tone)} \xB7 ${new Date(a.updatedAt).toLocaleString("ko-KR")}</span></div>
      <div class="a"><button type="button" class="vbtn vbtn--sm" data-goslot="${esc(a.key)}">\uC640\uC774\uC5B4\uC5D0\uC11C \uBCF4\uAE30</button><button type="button" class="vbtn vbtn--sm vbtn--ghost" data-unassign="${esc(a.key)}">\uD574\uC81C</button></div></div>`;
    }).join("")}</div></div>`).join("");
    fitThumbs($("#view-board"));
  }
  var exportText = () => JSON.stringify({ ...S, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), source: "BAROBILL Design Lab" }, null, 2);
  function importText(text) {
    const data = JSON.parse(text);
    if (!data || typeof data !== "object" || !("assignments" in data)) throw new Error("Design Lab \uB0B4\uBCF4\uB0B4\uAE30 \uB0B4\uC6A9\uC774 \uC544\uB2D9\uB2C8\uB2E4");
    Object.assign(S.assignments, data.assignments || {});
    const ids = new Set(S.presets.map((p) => p.id));
    S.presets.push(...(data.presets || []).filter((p) => !ids.has(p.id)));
    save();
    W.mounts.forEach((_, k) => unmountSlot(k));
    syncSlots();
    drawDictionary();
    drawBoard();
    drawInspector();
  }
  function route() {
    const h = location.hash.slice(1);
    let view = "workspace";
    if (h === "board") view = "board";
    else if (h.startsWith("c-") && openDetail(h.slice(2))) view = "detail";
    for (const v of ["workspace", "detail", "board"]) $(`#view-${v}`).hidden = v !== view;
    document.querySelectorAll(".vdl-nav-a[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === (h === "dictionary" ? "dictionary" : view === "detail" ? "dictionary" : view)));
    if (view === "board") drawBoard();
    if (view === "workspace") {
      requestAnimationFrame(layoutFrame);
      if (h === "dictionary") $("#dictionary").scrollIntoView();
      else if (!h || h === "workspace") window.scrollTo(0, 0);
      fitThumbs(document);
    } else window.scrollTo(0, 0);
  }
  function goSlot(key) {
    if (location.hash && location.hash !== "#workspace") location.hash = "workspace";
    setTimeout(() => {
      const el = resolve(key);
      if (el) selectEl(el, true);
    }, 60);
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    const ds = t.dataset;
    if (t.id === "m-browse") setPick(false);
    else if (t.id === "m-pick") setPick(true);
    else if (t.id === "v-design") setView("design");
    else if (t.id === "v-wire") setView("wire");
    else if (t.id === "z-fit") {
      zoom = "fit";
      layoutFrame();
      drawBar();
    } else if (t.id === "z-100") {
      zoom = "100";
      layoutFrame();
      drawBar();
    } else if (ds.page) W.doc?.getElementById(ds.page)?.scrollIntoView({ block: "start" });
    else if (ds.goslot) goSlot(ds.goslot);
    else if (ds.place) {
      if (S.assignments[W.selected?.key]?.component !== ds.place) place(newLook(ds.place));
    } else if (ds.preset) {
      const pr = S.presets.find((p) => p.id === ds.preset);
      if (pr) place(lookOf(pr));
    } else if (ds.tab) {
      pickerTab = ds.tab;
      drawInspector();
    } else if (ds.act === "parent") {
      const el = resolve(W.selected.key)?.parentElement;
      if (el && !el.classList.contains("body") && el.closest(".sec > .body")) selectEl(el);
    } else if (ds.act === "deselect") selectEl(null);
    else if (ds.act === "unassign") {
      delete S.assignments[W.selected.key];
      save();
      syncSlots();
      drawInspector();
    } else if (ds.act === "save-preset") {
      const a = S.assignments[W.selected.key];
      savePreset($("#pr-name").value.trim(), lookOf(a));
      drawInspector();
      toast("\uC870\uD569\uC744 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4");
    } else if (ds.unassign) {
      delete S.assignments[ds.unassign];
      save();
      syncSlots();
      drawBoard();
    } else if (ds.delPreset) {
      S.presets = S.presets.filter((p) => p.id !== ds.delPreset);
      save();
      drawDictionary();
      drawBar();
    } else if (ds.editPreset) D.pendingPreset = ds.editPreset;
    else if (ds.frame) {
      D.frame = ds.frame;
      drawDetailPreview();
    } else if (t.closest("#cd-variants") && ds.variant) {
      D.look.variant = ds.variant;
      openDetailRedraw();
    } else if (t.closest("#cd-tones") && ds.tone) {
      D.look.tone = ds.tone;
      D.look.grain = null;
      openDetailRedraw();
    } else if (ds.load) {
      const p = S.presets.find((x) => x.id === ds.load);
      if (p) {
        D.look = lookOf(p);
        openDetailRedraw();
      }
    } else if (t.id === "cd-save") {
      savePreset($("#cd-name").value.trim(), D.look);
      $("#cd-name").value = "";
      drawDetailPreview();
      toast("\uC870\uD569 \uC800\uC7A5 \u2014 \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4 \uC2AC\uB86F\uC758 \u2018\uC870\uD569\u2019 \uD0ED\uC5D0\uC11C \uB123\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4");
    } else if (t.id === "cd-reset") {
      D.look = newLook(D.id);
      openDetailRedraw();
    } else if (t.id === "bd-copy") {
      navigator.clipboard?.writeText(exportText()).then(() => toast("JSON\uC744 \uBCF5\uC0AC\uD588\uC2B5\uB2C8\uB2E4"), () => {
        showExport();
        toast("\uBCF5\uC0AC\uAC00 \uB9C9\uD600 \uC544\uB798 \uCE78\uC5D0 \uD45C\uC2DC\uD588\uC2B5\uB2C8\uB2E4");
      });
    } else if (t.id === "bd-show") showExport();
    else if (t.id === "bd-import") {
      try {
        importText($("#bd-text").value);
        toast("\uAC00\uC838\uC624\uAE30 \uC644\uB8CC (\uAE30\uC874 \uBC30\uCE58\uC640 \uD569\uCE68)");
      } catch (err) {
        toast(err.message || "\uAC00\uC838\uC624\uAE30 \uC2E4\uD328");
      }
    } else if (t.id === "bd-clear") {
      if (t.dataset.armed) {
        S.assignments = {};
        save();
        syncSlots();
        drawBoard();
        t.textContent = "\uC804\uCCB4 \uC9C0\uC6B0\uAE30";
        delete t.dataset.armed;
        toast("\uBC30\uCE58\uB97C \uBAA8\uB450 \uC9C0\uC6E0\uC2B5\uB2C8\uB2E4");
      } else {
        t.dataset.armed = "1";
        t.textContent = "\uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uC9C0\uC6CC\uC9D1\uB2C8\uB2E4";
        setTimeout(() => {
          delete t.dataset.armed;
          t.textContent = "\uC804\uCCB4 \uC9C0\uC6B0\uAE30";
        }, 3e3);
      }
    }
  });
  function openDetailRedraw() {
    mountEditor($("#cd-ed"), () => D.look, () => drawDetailPreview());
    drawDetailPreview();
  }
  function showExport() {
    $("#bd-text").value = exportText();
    $("#bd-text").focus();
    $("#bd-text").select();
  }
  $("#bd-file").addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      importText(await f.text());
      toast("\uAC00\uC838\uC624\uAE30 \uC644\uB8CC (\uAE30\uC874 \uBC30\uCE58\uC640 \uD569\uCE68)");
    } catch (err) {
      toast(err.message || "\uAC00\uC838\uC624\uAE30 \uC2E4\uD328");
    }
    e.target.value = "";
  });
  document.addEventListener("keydown", keys);
  window.addEventListener("hashchange", route);
  window.addEventListener("resize", layoutFrame);
  window.addEventListener("storage", (e) => {
    if (e.key === KEY && e.newValue) {
      try {
        Object.assign(S, JSON.parse(e.newValue));
        syncSlots();
      } catch {
      }
    }
  });
  new ResizeObserver(layoutFrame).observe($("#stage"));
  var IDB = {
    open() {
      return new Promise((res, rej) => {
        const r = indexedDB.open("bbl-lab", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("wf");
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    },
    async get() {
      try {
        const db = await this.open();
        return await new Promise((res) => {
          const q = db.transaction("wf").objectStore("wf").get("current");
          q.onsuccess = () => res(q.result || null);
          q.onerror = () => res(null);
        });
      } catch {
        return null;
      }
    },
    async put(v) {
      try {
        const db = await this.open();
        await new Promise((res) => {
          const t = db.transaction("wf", "readwrite");
          t.objectStore("wf").put(v, "current");
          t.oncomplete = res;
          t.onerror = res;
        });
      } catch {
      }
    }
  };
  function showWireframe(html, info) {
    W.wfReady = true;
    W.wfInfo = info;
    $("#drop").hidden = true;
    $("#loading").hidden = false;
    $("#wf-name").textContent = info ? `${info.name} \xB7 ${(info.size / 1024).toFixed(0)}KB` : "";
    $("#wf").srcdoc = html;
  }
  async function acceptFile(f) {
    if (!f) return;
    const html = await f.text();
    if (!/<html|<!doctype/i.test(html.slice(0, 2e3)) || !html.includes('class="page"')) {
      toast("\uD654\uBA74\uC124\uACC4\uC11C HTML\uC774 \uC544\uB2CC \uAC83 \uAC19\uC2B5\uB2C8\uB2E4 (.page \uAD6C\uD68D\uC774 \uC5C6\uC74C)");
      return;
    }
    const info = { name: f.name, size: f.size, loadedAt: Date.now() };
    await IDB.put({ ...info, html });
    showWireframe(html, info);
    toast("\uD654\uBA74\uC124\uACC4\uC11C\uB97C \uBD88\uB7EC\uC654\uC2B5\uB2C8\uB2E4");
  }
  async function bootWireframe() {
    const saved = await IDB.get();
    if (saved?.html) return showWireframe(saved.html, saved);
    try {
      const r = await fetch("wireframe.html");
      if (r.ok) {
        const html = await r.text();
        if (html.includes('class="page"')) return showWireframe(html, { name: "wireframe.html", size: html.length });
      }
    } catch {
    }
    $("#loading").hidden = true;
    $("#drop").hidden = false;
  }
  var wf = $("#wf");
  wf.addEventListener("load", onFrameLoad);
  for (const id of ["#wf-file", "#wf-file2"]) $(id).addEventListener("change", (e) => {
    acceptFile(e.target.files?.[0]);
    e.target.value = "";
  });
  var stageEl = $("#stage");
  stageEl.addEventListener("dragover", (e) => {
    e.preventDefault();
    stageEl.classList.add("dragging");
  });
  stageEl.addEventListener("dragleave", () => stageEl.classList.remove("dragging"));
  stageEl.addEventListener("drop", (e) => {
    e.preventDefault();
    stageEl.classList.remove("dragging");
    acceptFile(e.dataTransfer?.files?.[0]);
  });
  bootWireframe();
  drawBar();
  drawDictionary();
  drawInspector();
  route();
})();
