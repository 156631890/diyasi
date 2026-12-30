import { cuts, lengths, waistBands, type SizeRow, type Unit } from "./fit-charts";

// The inch endpoints are transcribed independently, including the two different
// upper limits for M. Do not infer missing values from a similar style number.
const compact: Record<Unit, readonly SizeRow[]> = {
  cm: [
    ["S",68,72,91,95], ["M",73,77,96,100], ["L",78,82,101,105],
    ["XL",83,87,106,110], ["2XL",88,92,111,115],
  ],
  in: [
    ["S",26.75,28.25,35.75,37.5], ["M",28.75,30.25,37.75,38.25],
    ["L",30.75,32.25,39.75,41.25], ["XL",32.75,34.25,41.75,43.25],
    ["2XL",34.75,36.25,43.75,45.25],
  ],
};
const shortHip = { cm: compact.cm.slice(0,4), in: compact.in.slice(0,4) };
const regularHip = { cm: shortHip.cm, in: shortHip.in.map((row): SizeRow =>
  row[0] === "M" ? ["M",28.75,30.25,37.75,39.25] : row) };

const hips = {
  shortHip, shortExtended: compact, regularHip,
  classic5: cuts[0].chart, classic4: cuts[2].chart, wide: cuts[1].chart,
};
const lengthColumns = {
  a: { cm: [15,15.4,15.8,16.2,16.6,17], in: [5.9,6.06,6.22,6.38,6.54,6.7] },
  b: lengths[2],
  c: { cm: [23,24,25,26,27,28], in: [9.05,9.45,9.84,10.24,10.63,11.02] },
  // M004 has a 22 cm S-to-M step in its own image. Keep it distinct from M004 Print.
  d: { cm: [23,45,46,47,48,49], in: [9.05,17.7,18.1,18.5,18.9,19.3] },
  e: { cm: [32.5,33.6,34.7,35.8,36.9,38], in: [12.8,13.2,13.66,14.1,14.5,14.95] },
  f: lengths[0],
  g: lengths[1],
  h: { cm: [8.9,9.5,10.1,10.7,11.3,11.9], in: [3.5,3.74,3.97,4.21,4.44,4.68] },
};
type Chart = keyof typeof hips | keyof typeof lengthColumns;
// Map each reviewed model to its printed columns and the exact source image.
const printed: Record<string, [Chart, string]> = {
  "DYS201": ["regularHip", "af211e0cbfed62115bc6"],
  "DYS202": ["regularHip", "45c0a136f757d1108815"],
  "DYS204": ["regularHip", "a362b69e64a3434aa253"],
  "DYS205": ["regularHip", "08de2f4328b39c299eb8"],
  "DYS206": ["regularHip", "37ecf5f9524ba7e74c4a"],
  "DYS208": ["regularHip", "32c5fca07912eed4ad68"],
  "DYS210": ["classic4", "7f92f7cf73d9d454f445"],
  "DYS214": ["classic5", "4e1ccc90187800e36ac9"],
  "DYS215": ["wide", "8b38d9242dc779208b55"],
  "DYS218": ["wide", "48cab88493bb86bcd84e"],
  "DYS219": ["classic5", "4a99440d7c20f19d0227"],
  "DYS223": ["classic5", "020a5f8d6cb6d23776d3"],
  "DYS224": ["shortExtended", "f063a5ef6c88e6662119"],
  "DYS225": ["classic5", "2a965ade3acfa10ba7a9"],
  "DYS226": ["shortHip", "26c379e83e3913c1a566"],
  "DYS227": ["classic4", "746dae0e9a1d2dcab640"],
  "DYS228": ["shortHip", "431d2421015e640be14c"],
  "DYS229": ["shortHip", "48868af6a89f5bc5d0cd"],
  "DYS230": ["classic4", "66b2d939031b2b3b95f8"],
  "DYS301": ["shortHip", "fe1df1f26d3097be2429"],
  "DYS302": ["shortHip", "91feef0e6daf7ec0eb68"],
  "DYS306": ["shortHip", "b948a909f2b487f514fc"],
  "DYS311": ["shortHip", "4270075bdb8051e0d5c3"],
  "DYS314": ["shortHip", "d69411d6fd8071fdaa20"],
  "DYS322": ["shortHip", "1af8e0222fa1e1246bc9"],
  "DYS323": ["shortHip", "320af4bf55018ebe52ad"],
  "LS005": ["shortHip", "27a10374fcd7ab5f967c"],
  "LS005-142": ["shortHip", "fa7c8cfc7576251d6503"],
  "LS006": ["shortHip", "72faa45b2fedd56b7af9"],
  "M001": ["a", "9a50fd67e3fafdd22c15"],
  "M001 Print": ["a", "e1dcebff7ff453dd11ee"],
  "M002": ["b", "4231b5f40206c9d0cdd9"],
  "M002 Print": ["b", "a9e81996242a689ad657"],
  "M003": ["c", "6e5dd70869e3743fa971"],
  "M003 Print": ["c", "94ec6f786de31c74a5fe"],
  "M004": ["d", "3cc7a48a2f451d26428a"],
  "M004 Print": ["c", "ec2e154ca51f43b7fc80"],
  "M005": ["e", "469bd52f7a8451bbbb33"],
  "M005 Print": ["e", "3bb39170c40434fac35a"],
  "M006": ["f", "26ba65a0a8da195f1e1e"],
  "M006 Print": ["f", "f530a230ec22eba4c7cd"],
  "M007": ["g", "27977d5d69715b9237d7"],
  "M007 Print": ["g", "3bf58baa120666d5aa5d"],
  "M008": ["h", "284dfa56889a2334d560"],
  "M008 Print": ["h", "75a5341a84e8d3892fd8"],
};

export type PrintedRow = {
  size: string;
  waist: [number,number,number,number];
  hip?: [number,number,number,number];
  length?: [number,number];
};

export function printedRows(model: string, src: string): PrintedRow[] {
  const ref = printed[model];
  if (!ref || src !== `/media/catalog/${ref[1]}.jpg`) {
    throw new Error("Review chart source before reusing its rows for " + model);
  }
  const [code] = ref;
  if (Object.hasOwn(hips, code)) {
    const group = hips[code as keyof typeof hips];
    return group.cm.map(([size,w0,w1,h0,h1], i) => {
      const [,w2,w3,h2,h3] = group.in[i];
      return { size, waist: [w0,w1,w2,w3], hip: [h0,h1,h2,h3] };
    });
  }
  const series = lengthColumns[code as keyof typeof lengthColumns];
  return waistBands.cm.map(([size,w0,w1], i) => {
    const [,w2,w3] = waistBands.in[i];
    return { size, waist: [w0,w1,w2,w3], length: [series.cm[i],series.in[i]] };
  });
}
