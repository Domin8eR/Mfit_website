import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../../lib/motion";

const languages = ["Python", "Java", "JavaScript", "PHP"];

const codeSnippets = {
  Python: `# /v1/scrape — returns JSON + Excel (recommended)
import requests

url = "https://portal.mfit.co.in/rest/file/v1/scrape?apiKey=API_KEY&fmt=json"

payload = {'password': ''}
files = [('file', open('/path/to/statement.pdf', 'rb'))]

response = requests.request("POST", url, data=payload, files=files)
print(response.text.encode('utf8'))

# fmt options: "json" | "zip" (Excel) | "json+zip" (both)`,
  Java: `// /v1/scrape — returns JSON + Excel (recommended)
OkHttpClient client = new OkHttpClient().newBuilder().build();
RequestBody body = new MultipartBody.Builder()
  .setType(MultipartBody.FORM)
  .addFormDataPart("file", "file",
     RequestBody.create(MediaType.parse("application/octet-stream"),
       new File("/path/to/statement.pdf")))
  .addFormDataPart("password", "")
  .build();
Request request = new Request.Builder()
  .url("https://portal.mfit.co.in/rest/file/v1/scrape?apiKey=API_KEY&fmt=json")
  .method("POST", body)
  .build();
Response response = client.newCall(request).execute();`,
  JavaScript: `// /v1/scrape — returns JSON + Excel (recommended)
var form = new FormData();
form.append("file", fileInput.files[0], "file");
form.append("password", "");

$.ajax({
  url: "https://portal.mfit.co.in/rest/file/v1/scrape?apiKey=API_KEY&fmt=json",
  method: "POST",
  processData: false,
  contentType: false,
  data: form
}).done(function(response) {
  console.log(response);
});`,
  PHP: `// /v1/scrape — returns JSON + Excel (recommended)
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://portal.mfit.co.in/rest/file/v1/scrape?apiKey=API_KEY&fmt=json');
$request->setMethod(HTTP_Request2::METHOD_POST);
$request->addPostParameter(array('password' => ''));
$request->addUpload('file', '/path/to/statement.pdf', 'file', 'application/pdf');
$response = $request->send();
echo $response->getBody();`,
};

const endpoints = [
  {
    method: "POST",
    url: "portal.mfit.co.in/rest/file/v1/scrape",
    badge: "Recommended",
    desc: "The latest endpoint. Handles multiple files in a single call and returns JSON, Excel (zip), or both — controlled by the fmt parameter. If processing more than one file, the response contains individual outputs per file plus a consolidated combined output.",
    params: [
      ["apiKey", "Query", "Your API key (required for all calls)"],
      ["fmt", "Query", "json (default) · zip (Excel) · json+zip (both)"],
      ["file", "Body (form-data)", "File(s) to process — PDF, XLS, or HTML"],
      ["password", "Body (form-data)", "Password for the file, if password-protected"],
    ],
  },
  {
    method: "POST",
    url: "portal.mfit.co.in/rest/file/scrape",
    desc: "Processes one file at a time and returns structured JSON. Best for single-document integrations where you need JSON output directly in the API response.",
    params: [
      ["apiKey", "Query", "Your API key"],
      ["file", "Body (form-data)", "File to process"],
      ["password", "Body (form-data)", "File password (if applicable)"],
    ],
  },
  {
    method: "POST",
    url: "portal.mfit.co.in/rest/file/scrapeToFile",
    desc: "Processes one file and returns a zip containing one or more Excel files. Use when your workflow needs the output in Excel format rather than JSON.",
    params: [
      ["apiKey", "Query", "Your API key"],
      ["file", "Body (form-data)", "File to process"],
      ["password", "Body (form-data)", "File password (if applicable)"],
    ],
  },
];

const httpCodes = [
  ["200", "Success — full output returned"],
  ["206", "Partial Content — document processed but has errors; partial output is returned"],
  ["400", "Bad Request — invalid request (check password and query parameters)"],
  ["401", "Unauthorized — API key is invalid or expired"],
  ["412", "Precondition Failed — API key is being used from an unverified source"],
  ["440", "Session Timeout — applicable to portal users (not direct API calls)"],
  ["500", "Internal Server Error — server issue, retry after a moment"],
  ["501", "Not Implemented — unrecognised file format"],
];

export default function DeveloperApi() {
  const [lang, setLang] = useState("Python");

  return (
    <section id="api" data-testid="developer-api-section" className="bg-ink text-zinc-100 py-24 sm:py-32 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #27272A 1px, transparent 1px), linear-gradient(to bottom, #27272A 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div {...fadeUp}>
          <p className="text-xs uppercase tracking-[0.22em] text-sapphire font-medium">Developer API</p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-bold text-white max-w-3xl">
            Integrate once.<br />
            <span className="text-sapphire">Parse everything.</span>
          </h2>
          <p className="mt-6 text-base text-zinc-400 max-w-2xl leading-relaxed">
            MFIT's REST API gives your platform access to the largest financial document parsing library in Indian wealth management. Upload any PDF, XLS, or HTML file — MFIT automatically identifies the document type, parses it, enriches it with ISIN/fund master data, runs analytics, and returns clean JSON or Excel. No document format parameter needed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://documentation-xkbvr3t3fa-el.a.run.app/#introduction"
              target="_blank"
              rel="noreferrer"
              data-testid="api-docs-link"
              className="inline-flex items-center gap-2 bg-white text-ink text-sm font-medium px-6 py-3.5 hover:bg-sapphire hover:text-white transition-colors"
            >
              Full API Documentation ↗
            </a>
            <a
              href="mailto:rahul@mfit.co.in"
              data-testid="api-get-key"
              className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-100 text-sm font-medium px-6 py-3.5 hover:border-sapphire hover:text-sapphire transition-colors"
            >
              Get Your API Key
            </a>
          </div>
          <p className="mt-6 text-xs text-zinc-500">
            API keys are issued on request. Email rahul@mfit.co.in to get started.
          </p>
        </motion.div>

        {/* Three Services */}
        <motion.div {...fadeUp} className="mt-20">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">How The API Works</p>
          <h3 className="font-display mt-4 text-3xl sm:text-4xl tracking-tighter font-bold text-white">
            Three services embedded in one API call
          </h3>
          <p className="mt-4 text-sm text-zinc-400 max-w-2xl">
            Every MFIT API call runs three processing layers automatically — you get all three in a single response.
          </p>
          <div className="mt-10 grid md:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800">
            {[
              { label: "Parsing", desc: "Plain extraction of all data from the document as-is — holdings, transactions, personal info, dates. Covers 1,000+ document formats with 99.9% accuracy." },
              { label: "Enrichment", desc: "Automatically adds data not present in the document: ISIN lookups, AMFI codes, BSE scheme codes, scheme type, sub-category, NAV as of 31 Jan 2018 (for LTCG), and more." },
              { label: "Analytics Built-in", desc: "IRR / annualised returns, 3-year returns, FIFO unit ageing, exit load calculations, tax (STCG/LTCG) summaries — computed at holding, group, PAN, and advisor levels." },
            ].map((s) => (
              <div key={s.label} className="bg-ink p-8">
                <div className="font-display text-xl font-bold text-white">{s.label}</div>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Start with tabs */}
        <motion.div {...fadeUp} className="mt-20">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">Quick Start</p>
          <h3 className="font-display mt-4 text-3xl sm:text-4xl tracking-tighter font-bold text-white">
            Make your first API call
          </h3>
          <p className="mt-4 text-sm text-zinc-400 max-w-2xl">
            Replace <code className="bg-zinc-900 text-sapphire px-1.5 py-0.5 text-xs">API_KEY</code> with your key. The API auto-detects the document format — no need to specify it.
          </p>

          <div className="mt-8 border border-zinc-800 bg-black/40">
            <div className="flex border-b border-zinc-800 overflow-x-auto">
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  data-testid={`api-tab-${l.toLowerCase()}`}
                  className={`px-5 py-3 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap ${
                    lang === l
                      ? "bg-zinc-900 text-sapphire border-b-2 border-sapphire"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <pre className="p-6 overflow-x-auto text-xs sm:text-sm leading-relaxed font-mono text-zinc-300 code-block">
              {codeSnippets[lang]}
            </pre>
          </div>
        </motion.div>

        {/* Endpoints */}
        <motion.div {...fadeUp} className="mt-20">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">API Endpoints</p>
          <h3 className="font-display mt-4 text-3xl sm:text-4xl tracking-tighter font-bold text-white">
            Three endpoints, one API key
          </h3>
          <div className="mt-10 space-y-px bg-zinc-800 border border-zinc-800">
            {endpoints.map((ep, i) => (
              <div key={i} className="bg-ink p-6 sm:p-8" data-testid={`endpoint-${i}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-sapphire text-white text-xs font-mono font-semibold px-2.5 py-1">{ep.method}</span>
                  <span className="font-mono text-sm text-zinc-200 break-all">{ep.url}</span>
                  {ep.badge && (
                    <span className="text-xs px-2 py-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider font-medium">
                      {ep.badge}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{ep.desc}</p>
                <div className="mt-5 overflow-x-auto border border-zinc-800">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-zinc-900/60 text-zinc-400 uppercase tracking-wider">
                        <th className="text-left p-3 font-medium">Parameter</th>
                        <th className="text-left p-3 font-medium">Type</th>
                        <th className="text-left p-3 font-medium">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ep.params.map((p) => (
                        <tr key={p[0]} className="border-t border-zinc-800 text-zinc-300">
                          <td className="p-3 font-mono text-sapphire">{p[0]}</td>
                          <td className="p-3">{p[1]}</td>
                          <td className="p-3 text-zinc-400">{p[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Response Schema */}
        <motion.div {...fadeUp} className="mt-20">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">Output Schema</p>
          <h3 className="font-display mt-4 text-3xl sm:text-4xl tracking-tighter font-bold text-white">
            Consistent JSON structure across all document types
          </h3>
          <p className="mt-4 text-sm text-zinc-400 max-w-3xl">
            Every document — regardless of source — maps to the same top-level structure. MFIT also automatically adds enriched fields not present in the original document (ISIN, AMFI code, scheme type, etc.).
          </p>
          <div className="mt-8 border border-zinc-800 bg-black/40">
            <div className="px-6 py-3 border-b border-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-500">
              Response Structure
            </div>
            <pre className="p-6 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-zinc-300">
{`[
  "fileName": "statement.pdf",
  "documentFormat": "CAMS",  // auto-detected
  "startDate": "01-Apr-2000",
  "endDate": "30-Jun-2024",
  "personalInfo": { name, email, address, pan },
  "groups": {
    "Investor Name": {
      "mutualFunds[n]": {  // holdings
        isin, amfiCode, bseSchemeCode, schemeType,  // enriched ↑
        nav, closingBalance, closingNetAmount,
        "mftransactions[n]": { date, txType, units, amount },
        "mf_returnsInfo": { annualizedReturn, annualizedReturn_3years },  // analytics ↑
        "mf_ageing[n]": { FIFO, exitLoadApplicable, unitsCategory },
        "mf_taxInfo[n]": { STCG, LTCG by financial year }
      },
      "Panwise_returnsInfo[n]": { returns per PAN + asset class },
      "advisor_returnsInfo[n]": { returns per advisor / distributor }
    }
  },
  "errors": []  // blank if clean, partial output on HTTP 206
]`}
            </pre>
          </div>
          <p className="mt-6 text-sm text-zinc-400 leading-relaxed max-w-3xl">
            For NSDL/CDSL statements, the same structure additionally includes <code className="bg-zinc-900 text-sapphire px-1.5 py-0.5 text-xs">equities</code>, <code className="bg-zinc-900 text-sapphire px-1.5 py-0.5 text-xs">corporateBonds</code>, <code className="bg-zinc-900 text-sapphire px-1.5 py-0.5 text-xs">assetClassComposition</code>, and demat-specific fields. Bank statements return <code className="bg-zinc-900 text-sapphire px-1.5 py-0.5 text-xs">bankAccountInfo</code>, <code className="bg-zinc-900 text-sapphire px-1.5 py-0.5 text-xs">bankAccountsSummary</code>, and <code className="bg-zinc-900 text-sapphire px-1.5 py-0.5 text-xs">bankTransactions</code>.
          </p>
        </motion.div>

        {/* HTTP Codes */}
        <motion.div {...fadeUp} className="mt-20">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-medium">Error Handling</p>
          <h3 className="font-display mt-4 text-3xl sm:text-4xl tracking-tighter font-bold text-white">
            Standard HTTP response codes
          </h3>
          <p className="mt-4 text-sm text-zinc-400 max-w-2xl">
            MFIT returns standard HTTP codes. A successful call returns <span className="text-sapphire font-mono">200</span>. Partial processing (document read but with errors) returns <span className="text-sapphire font-mono">206</span> with partial output included.
          </p>
          <div className="mt-8 overflow-x-auto border border-zinc-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-zinc-900/60 text-zinc-400 uppercase tracking-wider text-xs">
                  <th className="text-left p-4 font-medium w-24">Code</th>
                  <th className="text-left p-4 font-medium">Meaning</th>
                </tr>
              </thead>
              <tbody>
                {httpCodes.map(([c, m]) => (
                  <tr key={c} className="border-t border-zinc-800 text-zinc-300">
                    <td className="p-4 font-mono text-sapphire">{c}</td>
                    <td className="p-4 text-zinc-400">{m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Ready CTA */}
        <motion.div
          {...fadeUp}
          className="mt-20 border-t border-zinc-800 pt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
          data-testid="api-ready-cta"
        >
          <h3 className="font-display text-3xl sm:text-4xl tracking-tighter font-bold text-white">
            Ready to integrate?
          </h3>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://documentation-xkbvr3t3fa-el.a.run.app/#introduction"
              target="_blank"
              rel="noreferrer"
              data-testid="api-ready-docs"
              className="inline-flex items-center gap-2 bg-white text-ink text-sm font-medium px-6 py-3.5 hover:bg-sapphire hover:text-white transition-colors"
            >
              Full API Docs ↗
            </a>
            <a
              href="mailto:rahul@mfit.co.in"
              data-testid="api-ready-key"
              className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-100 text-sm font-medium px-6 py-3.5 hover:border-sapphire hover:text-sapphire transition-colors"
            >
              Get API Key
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
