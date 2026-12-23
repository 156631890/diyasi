type SizeRow = { size: string; waistCm: string; secondaryCm: string };

type ProductSourceEvidence = {
  secondaryUrl: string;
  catalogueNote: string;
  sizeChartNote: string;
  secondaryHeader: string;
  sizeRows: SizeRow[];
};

const womensWaistHipRows: SizeRow[] = [
  { size: "S", waistCm: "68–72", secondaryCm: "91–95" },
  { size: "M", waistCm: "73–77", secondaryCm: "96–100" },
  { size: "L", waistCm: "78–82", secondaryCm: "101–105" },
  { size: "XL", waistCm: "83–87", secondaryCm: "106–110" },
];

export const dys323ChartNote =
  "The DYS323 chart lists 96–100 cm for the M hip, but the inch row reads 37.75–38.25 in. The upper values disagree. Confirm the intended range with the factory before converting sizes or printing labels.";

// These are transcriptions of the size-chart images attached to the original
// manufacturer listings, not approved finished-garment specifications.
export const productSourceEvidence: Record<string, ProductSourceEvidence> = {
  DYS201: {
    secondaryUrl:
      "https://diyasiapparel.com/product/wholesale-ladies-low-waist-cotton-bikini-panties-soft-breathable-women-s-briefs-diyasi-apparel/",
    catalogueNote:
      "Both DIYASI listings describe a 120-piece catalogue minimum with mixed sizes and colors. They disagree on the number of stock colors (11 versus 13), so request a current swatch card and confirm the allocation, logo and packaging minimums in the quotation.",
    sizeChartNote:
      "The original catalogue chart gives body waist and hip ranges. Use the separate finished garment table above to compare samples.",
    secondaryHeader: "Hip (cm)",
    sizeRows: womensWaistHipRows,
  },
  DYS323: {
    secondaryUrl:
      "https://diyasiapparel.com/product/laser-cut-brazilian-seamless-panties-oem-one-piece-bonded-gusset-underwear-manufacturer/",
    catalogueNote:
      "Both DIYASI listings describe a 120-piece catalogue minimum with mixed sizes and colors. Confirm the selected colors, logo process and any custom-component minimums in the quotation; the listings do not document a bonded-gusset test result.",
    sizeChartNote: "The chart gives body ranges. Use the separate finished garment table above for widths and lengths. " + dys323ChartNote,
    secondaryHeader: "Hip (cm)",
    sizeRows: womensWaistHipRows,
  },
  M005: {
    secondaryUrl:
      "https://diyasiapparel.com/product/factory-direct-wholesale-custom-recycled-polyester-men-s-boxer-briefs-5-inseam-underwear/",
    catalogueNote:
      "Both DIYASI listings describe a 120-piece catalogue minimum with mixed sizes and colors. One lists a recycled-polyester body and the other polyester/spandex; confirm the actual body and pouch composition, any recycled-content evidence and waistband minimums for your order.",
    sizeChartNote:
      'The attached manufacturer chart labels these columns "Waist" and "Length". It does not define how length is measured; the values below are not a verified 5-inch inseam or finished-garment tolerance.',
    secondaryHeader: "Length (cm, source label)",
    sizeRows: [
      { size: "S", waistCm: "70–75", secondaryCm: "32.5" },
      { size: "M", waistCm: "80–85", secondaryCm: "33.6" },
      { size: "L", waistCm: "90–95", secondaryCm: "34.7" },
      { size: "XL", waistCm: "100–105", secondaryCm: "35.8" },
      { size: "2XL", waistCm: "110–115", secondaryCm: "36.9" },
      { size: "3XL", waistCm: "120–125", secondaryCm: "38" },
    ],
  },
};

type FinishedGarmentSpec = {
  bodyWeightGsm?: number;
  note: string;
  // Size, flat waist width, flat hip width, side seam length, and rise in cm.
  rows: [string, number, number, number, number][];
};

export const finishedGarmentSpecs: Partial<Record<string, FinishedGarmentSpec>> = {
  DYS323: {
    bodyWeightGsm: 160,
    note: "Agree the tolerance for each measurement point on the approved sample, especially the side seam.",
    rows: [
      ["S", 30, 32, 7.6, 22.2],
      ["M", 32, 34, 7.6, 23],
      ["L", 34, 36, 7.6, 23.8],
      ["XL", 36, 38, 7.6, 24.6],
    ],
  },
  DYS214: {
    bodyWeightGsm: 170,
    note: "The factory sheet includes XS and 2XL in addition to the catalogue sizes S–XL. Ask which sizes are available and agree the tolerance for each point on the sample.",
    rows: [
      ["XS", 30, 36, 19, 26],
      ["S", 32, 38.1, 19.6, 26.8],
      ["M", 34, 40.2, 20.2, 27.6],
      ["L", 36, 42.3, 20.8, 28.4],
      ["XL", 38, 44.4, 21.4, 29.2],
      ["2XL", 40, 46.5, 22, 30],
    ],
  },
  DYS201: {
    note: "The factory chart lists a tolerance of ±1 cm at each point. The style’s process video shows machine sewing, thread trimming, pressing and a flat measurement check.",
    rows: [
      ["S", 32, 34, 5.7, 19.5],
      ["M", 34, 36, 6.1, 20.3],
      ["L", 36, 38, 6.5, 21.1],
      ["XL", 38, 40, 6.9, 21.9],
    ],
  },
};
