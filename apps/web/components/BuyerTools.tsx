import Image from "next/image";
import Link from "next/link";
import { catalogProducts } from "@/lib/catalog-source";
import { imageDescription } from "@/lib/catalog-images";
import { labelId, labelPath, oemPath, seamlessPath, stockLink, stockPath } from "@/lib/buyer-brief";
import { PairButton } from "./SampleList";
import s from "./BuyerTools.module.css";

const gussetGuide = "/resources/gusset-construction-womens-underwear-comfort-qc";
const cutGuide = "/resources/bikini-vs-brazilian-underwear";
const audit = "/downloads/diyasi-factory-review.csv";
const wash = "/downloads/diyasi-sample-wash-check.csv";
const refs = {
  DYS323: { view: "/media/catalog/03ef6662e57b052334fb.jpg", detail: "Bonded cotton gusset", cut: "Low-rise Brazilian" },
  DYS314: { view: "/media/catalog/e7af7c2eb6ec4cc571e7.jpg", detail: "Stitched cotton gusset", cut: "High-waist full brief" },
  DYS201: { view: "/media/catalog/fd6f51b119abd6cacee2.jpg", detail: "Plain leg edge", cut: "Low-rise bikini" },
  LS006: { view: "/media/catalog/39b6752a985ad43c658f.jpg", detail: "Lace at waist and legs", cut: "Lace Brazilian" },
};
type Model = keyof typeof refs;
const product = (model: Model) => catalogProducts.find(p => p.model_number === model)!;
const url = (model: Model) => "/products/" + product(model).slug;

function Detail({ src, large = false }: { src: string; large?: boolean }) {
  return <Image className={large ? s.photo : s.thumb} src={src} alt={imageDescription(src) ?? ""}
    width={large ? 360 : 160} height={large ? 360 : 160} sizes={large ? "(max-width: 620px) 42vw, 210px" : "86px"} />;
}

export function StylePair({ kind }: { kind: "gusset" | "cut" | "catalogue" | "development" }) {
  const cut = kind === "cut";
  const models: Model[] = cut ? ["DYS201", "LS006"] : ["DYS323", "DYS314"];
  const heading = {
    gusset: "Can seamless underwear keep a cotton gusset?",
    cut: "Which cut covers more of the back?",
    catalogue: "Choose by gusset finish and cut",
    development: "Specify the join on your sample",
  }[kind];
  return <section className={s.panel} aria-label={heading}>
    <h2>{heading}</h2>
    <p>{cut ? "Start with the bikini for more coverage or the Brazilian for a higher curve across the seat. Both examples have a 95% cotton, 5% spandex body."
      : kind === "gusset" ? "Yes. Both styles pair laser-cut leg edges with a 100% cotton lining. Compare the join where the lining meets the body."
      : kind === "catalogue" ? "Both have laser-cut edges and a 100% cotton gusset. Choose a style for its size chart. For a circular-knit brief, request a separate capability check in the sample form."
      : "Ask for the same base pattern in both finishes to isolate the effect of the join. Record edge lift, puckering and measurements after washing."}</p>
    <div className={s.pair}>
      {models.map(model => <Link key={model} href={url(model)} className={s.tile}>
        <Detail src={kind === "catalogue" ? product(model).image_url : refs[model].view} />
        <span><strong>{model}</strong><span>{refs[model].cut}</span><span>{refs[model].detail}</span></span>
      </Link>)}
    </div>
    <div className={s.actions}>
      <PairButton className={s.button} ids={models.map(model => product(model).slug)} />
      {kind === "catalogue" && <Link className={s.link} href={seamlessPath}>Develop an OEM style</Link>}
      {cut && <Link className={s.link} href={url("DYS323")}>See the polyamide Brazilian · DYS323</Link>}
      {cut && <a className={s.link} href="#section-6">Compare size M measurements</a>}
      {kind === "gusset" && <a className={s.link} href="#section-3">Compare two low-rise Brazilian styles</a>}
      {kind === "development" && <>
        <a className={s.link} href={wash} download>Wash check sheet (CSV)</a>
        <Link className={s.link} href={"/contact?from=" + encodeURIComponent(seamlessPath) + "#quote-form"}>Specify a join or label change</Link>
      </>}
    </div>
    <p className={s.note}>{cut ? "Photo sizes are unverified. Request the same labelled size and compare the actual measurements." : "The cuts also differ. Fit depends on more than the gusset attachment."}</p>
  </section>;
}

export function CoverageCheck() {
  return <div id="back-panel-check" className={s.coverage}>
    <h3>How much wider is the bikini at the back?</h3>
    <p>The size M bikini measures 2 cm wider at the flat hip, yet its rise is 2.7 cm shorter than the Brazilian’s. Neither figure gives you the width between the back leg openings. Measure that span on each sample.</p>
    <div className={s.measure}>
      <svg viewBox="0 0 272 194" role="img" aria-label="Rear view schematic. Mark the same drop from the top of each waistband, then measure horizontally between the back leg openings.">
        <path d="M18 23 H254 L246 74 Q174 91 160 165 H112 Q98 91 26 74Z" fill="#efe1d7" stroke="#715249" strokeWidth="2" />
        <path d="M20 39H252 M136 23V165" stroke="#715249" strokeDasharray="4 4" />
        <g stroke="#843c2d" strokeWidth="2" fill="none">
          <path d="M136 23 V107 M131 29 L136 23 L141 29 M131 101 L136 107 L141 101" />
          <path d="M85 107H187 M91 102 L85 107 L91 112 M181 102 L187 107 L181 112" />
        </g>
        <g textAnchor="middle" fill="#48251d" fontSize="13" fontWeight="600">
          <text x="136" y="16">Top of waistband</text><text x="164" y="73">Drop</text>
          <text x="136" y="131">Width</text><text x="136" y="188">Back view · schematic</text>
        </g>
      </svg>
      <ol>
        <li>Lay both briefs back up, relaxed, with the waistband level. Choose a drop that crosses both curved openings. Record it in cm.</li>
        <li>Measure straight across at that drop. Subtract the Brazilian width from the bikini width. A positive result means the bikini has more fabric across that line.</li>
        <li>Repeat after the same wash cycle. For fit, check edge movement after sitting and standing. The bonded Brazilian and cotton bikini use different fabrics and finishes.</li>
      </ol>
    </div>
    <div className={s.actions}>
      <PairButton className={s.button} ids={[product("DYS201").slug, product("DYS323").slug]} />
      <a className={s.link} download href="/downloads/diyasi-back-panel-check.csv">Back panel check sheet (CSV)</a>
      <Link className={s.link} href="/news/why-underwear-rides-up-seat-coverage">Check why the back rides up</Link>
    </div>
    <p className={s.note}>This pair adds DYS201 and DYS323 from the size M table. For the lace-trim comparison at the top of this guide, use DYS201 and LS006.</p>
  </div>;
}

const checks = {
  DYS323: "Check the bonded edge for lifting after the agreed wash cycle. Compare the low-rise Brazilian back with the greater coverage of DYS314.",
  DYS314: "Check the stitched end for puckering and compare the high waist and fuller back with the lower rise of DYS323. The two styles differ in both cut and construction.",
  DYS201: "Compare the rear panel width with LS006 at the same labelled size. Measure at the same distance below the waistband with both samples laid flat.",
  LS006: "Check how the lace sits at the waist and leg openings after stretching. The body is 95% cotton and 5% spandex. The lace is 80% polyamide and 20% spandex.",
};
export function ModelDecision({ model }: { model: string }) {
  if (!Object.hasOwn(refs, model)) return null;
  const id = model as Model;
  const mate = ({ DYS323: "DYS314", DYS314: "DYS323", DYS201: "LS006", LS006: "DYS201" } as const)[id];
  const gusset = id === "DYS323" || id === "DYS314";
  return <section className={s.panel}>
    <div className={s.feature}>
      <Detail src={refs[id].view} large />
      <div><h2>{id} · {refs[id].detail}</h2><p>{checks[id]}</p>
        <div className={s.actions}>
          <Link className={s.link} href={url(mate)}>Compare {mate} · {refs[mate].cut}</Link>
          <Link className={s.link} href={gusset ? gussetGuide : cutGuide}>{gusset ? "Compare gusset finishes" : "Compare bikini and Brazilian cuts"}</Link>
        </div>
        <div className={s.actions}>
          <PairButton className={s.button} ids={[product(id).slug, product(mate).slug]} />
          {id === "DYS201" && <Link className={s.link} href={stockLink(url(id))}>Edit a 120-piece stock request</Link>}
          {gusset && <a className={s.link} href={wash} download>Wash check sheet (CSV)</a>}
        </div>
      </div>
    </div>
  </section>;
}

export function ServiceDecision({ path }: { path: string }) {
  if (path === seamlessPath) return <StylePair kind="development" />;
  if (path === stockPath) return <section className={s.panel}>
    <h2>Plan a first order of DYS201</h2>
    <p>Start with 40 pieces in each of three colours. Edit the size split for each colour, then review the total before sending. Ask us to confirm availability before planning a launch.</p>
    <div className={s.actions}><Link className={s.button} href={stockLink(path)}>Edit the 120-piece example</Link>
      <Link className={s.link} href={url("DYS201")}>Inspect DYS201</Link></div>
  </section>;
  if (path === labelPath) return <section className={s.panel}>
    <h2>What changes on a branded LS006 sample?</h2>
    <div className={s.pair}>
      <div className={s.tile}><Detail src="/media/catalog/a1bcddf7b06fa06b6f61.jpg" /><span><strong>Care label</strong>Check placement, artwork size and the label supplier’s minimum.</span></div>
      <div className={s.tile}><Detail src="/media/catalog/be43994dc4419950dd86.jpg" /><span><strong>Retail pack</strong>Confirm units per pack, print setup and the minimum print run.</span></div>
    </div>
    <p>Quote the garment per colour and size. A custom waistband can have its own minimum in metres. Ask how much trim will remain after the first run.</p>
    <div className={s.actions}><Link className={s.button} href={"/contact?from=" + encodeURIComponent(path) + "&productId=" + labelId + "&plan=label#quote-form"}>Request a branded LS006 sample</Link>
      <Link className={s.link} href={url("LS006")}>Review the base style</Link></div>
    <div className={s.routes}>
      <div><Link className={s.link} href="/factory">Verify the production site</Link>Match the company and production address to your order documents. Ask which steps are subcontracted.
        <a href="/downloads/diyasi-factory-review.csv" className={s.link} download>Factory checklist (CSV)</a></div>
      <div><a className={s.link} href="#quote-reference">Compare DYS201 and LS006</a>Use the same quantities for the cotton bikini and lace Brazilian. Record sample fees, trim setup and freight separately.
        <a href="/downloads/private-label-underwear-brief.csv" className={s.link} download>Order brief (CSV)</a></div>
      <div><Link className={s.link} href={url("DYS201")}>Check the DYS201 reference</Link>Keep the approved sample and artwork version. Before reordering, confirm the fabric lot, remaining labels, repeat setup fees and lead time.</div>
    </div>
  </section>;
  if (path === oemPath) return <section className={s.panel}>
    <h2>From sketch to first pattern</h2>
    <div className={s.routes}>
      <div><strong>01 · Drawing</strong>Mark front rise, back coverage and the finished leg opening on your sketch.</div>
      <div><strong>02 · Fit revision</strong>Record the sample version, target and measured dimensions, and the change to approve.</div>
      <div><strong>03 · Material order</strong>Request the fabric minimum per dye lot, trim minimum per colour and usable balance.</div>
    </div>
    <div className={s.actions}><Link className={s.button} href={"/contact?from=" + encodeURIComponent(path) + "#quote-form"}>Prepare an OEM brief</Link>
      <Link className={s.link} href={labelPath}>Use an existing pattern with your label</Link></div>
  </section>;
  if (path === "/manufacturers/underwear-factory" || path === "/factory") {
    const factory = path === "/factory";
    return <section className={s.panel}>
      <div className={s.feature}>
        {factory && <Detail src={refs.DYS323.view} large />}
        <div><h2>{factory ? "What to check on a DYS323 production lot" : "Take a checklist to the factory review"}</h2>
          <p>{factory ? "The photograph shows the cotton gusset edge. To verify a shipment, ask for a dated inspection record with a lot number, sample count, edge defects, corrective work and release approval."
            : "Match the approved sample to a production lot. Record who checked it, which evidence you saw, what remains open and who can release the order."}</p>
          <div className={s.actions}>
            <a className={s.button} href={audit} download>Download blank audit checklist (CSV)</a>
            {factory && <Link className={s.link} href={url("DYS323")}>Inspect DYS323</Link>}
            <Link className={s.link} href={factory ? "/manufacturers/underwear-factory" : "/factory"}>{factory ? "Plan a factory review" : "View factory photographs"}</Link>
          </div>
        </div>
      </div>
    </section>;
  }
  return null;
}

export function RouteChooser() {
  return <section className={s.panel}>
    <h2>Which order are you planning?</h2>
    <div className={s.routes}>
      <div><Link className={s.link} href={stockPath}>Existing stock</Link>Check availability for 100 to 120 pieces. Send your size and colour split.<Link className={s.link} href={url("DYS201")}>DYS201 bikini</Link></div>
      <div><Link className={s.link} href={labelPath}>Private label</Link>Confirm the garment minimum by size and colour, then check each trim and pack minimum. Bring logo artwork.<Link className={s.link} href={url("LS006")}>LS006 lace trim</Link></div>
      <div><Link className={s.link} href={oemPath}>Custom pattern</Link>Fabric and trim choices determine the minimum. Send a sketch and target measurements.<Link className={s.link} href={url("DYS323")}>DYS323 construction example</Link></div>
    </div>
  </section>;
}
