export const moqRoutes = [
  {
    id: "ready-stock",
    title: "Existing style",
    label: "Catalogue style quantity",
    value: "Ready stock: 100–120 pieces, subject to confirmation",
    summary:
      "Mix available sizes and colours from finished stock. Confirm the assortment in writing.",
  },
  {
    id: "private-label",
    title: "Your label",
    label: "Private label quantity",
    value: "Confirmed against labels, waistband and packaging",
    summary:
      "When the factory makes garments with stocked fabric and trims, allow 100–120 pieces per style in one colour and size. Branding components may have separate minimums.",
  },
  {
    id: "custom-color",
    title: "Your colors",
    label: "Custom color quantity",
    value: "Confirmed for the selected fabric and dyeing route",
    summary:
      "Fabric, dye lot and color development determine the custom-color minimum.",
  },
  {
    id: "full-oem",
    title: "Your own design",
    label: "Full OEM quantity",
    value: "Quoted against the complete development brief",
    summary:
      "Pattern, construction, materials and packaging are reviewed before a quantity is confirmed.",
  },
] as const;
