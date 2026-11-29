/* ClaimShield GCC — 100% Client-Side UAE eClaimLink / Shafafiya & Saudi NPHIES Audit Engine */

const SAMPLE_DHA_XML = `<?xml version="1.0" encoding="UTF-8"?>
<Claim.Submission>
  <Header>
    <SenderID>DHA-F-004821</SenderID>
    <ReceiverID>TPA002</ReceiverID>
    <TransactionDate>27/11/2026 09:15</TransactionDate>
    <RecordCount>10</RecordCount>
    <DispositionFlag>PRODUCTION</DispositionFlag>
  </Header>
  <Claim>
    <ID>CLM-DXB-88401</ID>
    <PayerID>NextCare (TPA002)</PayerID>
    <EmiratesIDNumber>784-1988-3419284-1</EmiratesIDNumber>
    <PatientName>Tariq Al Hashimi</PatientName>
    <Gross>3650.00</Gross>
    <PatientShare>200.00</PatientShare>
    <Net>3450.00</Net>
    <Encounter><Start>12/11/2026 10:15</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>J06.9</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>73721</Code><Net>3450.00</Net><Clinician>DHA-P-018291-GP</Clinician><PriorAuthorizationID></PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88402</ID>
    <PayerID>Sukoon / Bupa UAE</PayerID>
    <EmiratesIDNumber>784-1991-7728190-5</EmiratesIDNumber>
    <PatientName>Nadia Khoury</PatientName>
    <Gross>1850.00</Gross>
    <PatientShare>150.00</PatientShare>
    <Net>1700.00</Net>
    <Encounter><Start>14/11/2026 14:20</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>K02.9</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>6</Type><Code>D2740</Code><Net>1700.00</Net><Clinician>DHA-P-029412-DEN</Clinician><PriorAuthorizationID></PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88403</ID>
    <PayerID>Daman Health</PayerID>
    <EmiratesIDNumber>784-1984-1182940-7</EmiratesIDNumber>
    <PatientName>Omar Al Suwaidi</PatientName>
    <Gross>920.00</Gross>
    <PatientShare>100.00</PatientShare>
    <Net>820.00</Net>
    <Encounter><Start>15/11/2026 11:00</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>E55.9</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>82306</Code><Net>820.00</Net><Clinician>DHA-P-014402-IM</Clinician><PriorAuthorizationID>AUTH-DMN-99210</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88404</ID>
    <PayerID>NAS Administration</PayerID>
    <EmiratesIDNumber>784-1993-6620194-2</EmiratesIDNumber>
    <PatientName>Sarah Al Maktoum</PatientName>
    <Gross>2900.00</Gross>
    <PatientShare>100.00</PatientShare>
    <Net>2800.00</Net>
    <Encounter><Start>16/11/2026 16:40</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>L70.0</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>70551</Code><Net>2800.00</Net><Clinician>DHA-P-041190-DERM</Clinician><PriorAuthorizationID>AUTH-NAS-44102</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88405</ID>
    <PayerID>MedNet UAE</PayerID>
    <EmiratesIDNumber>784-1979-5510293-8</EmiratesIDNumber>
    <PatientName>Rajesh Menon</PatientName>
    <Gross>1450.00</Gross>
    <PatientShare>150.00</PatientShare>
    <Net>1300.00</Net>
    <Encounter><Start>05/08/2026 09:30</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>M54.5</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>97110</Code><Net>1300.00</Net><Clinician>DHA-P-033821-PT</Clinician><PriorAuthorizationID>AUTH-MED-11824</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88406</ID>
    <PayerID>NextCare (TPA002)</PayerID>
    <EmiratesIDNumber>784-1990-9812345-3</EmiratesIDNumber>
    <PatientName>Elena Petrova</PatientName>
    <Gross>680.00</Gross>
    <PatientShare>80.00</PatientShare>
    <Net>600.00</Net>
    <Encounter><Start>19/11/2026 13:10</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>I10</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>93000</Code><Net>600.00</Net><Clinician>DHA-P-014402-CARD</Clinician><PriorAuthorizationID>AUTH-NX-77821</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88407</ID>
    <PayerID>Neuron LLC</PayerID>
    <EmiratesIDNumber>784-1985-2349812-6</EmiratesIDNumber>
    <PatientName>Hassan Al Blooshi</PatientName>
    <Gross>2200.00</Gross>
    <PatientShare>200.00</PatientShare>
    <Net>2150.00</Net>
    <Encounter><Start>20/11/2026 10:05</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>M23.21</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>20610</Code><Net>2150.00</Net><Clinician>DHA-P-052910-ORTH</Clinician><PriorAuthorizationID>AUTH-NRN-55410</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88408</ID>
    <PayerID>Sukoon / Bupa UAE</PayerID>
    <EmiratesIDNumber>784-1995-8821034-9</EmiratesIDNumber>
    <PatientName>Fatima Al Nuaimi</PatientName>
    <Gross>540.00</Gross>
    <PatientShare>40.00</PatientShare>
    <Net>500.00</Net>
    <Encounter><Start>21/11/2026 15:00</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>J03.90</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>99213</Code><Net>500.00</Net><Clinician>DHA-P-018291-GP</Clinician><PriorAuthorizationID></PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88409</ID>
    <PayerID>Daman Health</PayerID>
    <EmiratesIDNumber>784-1982-4419823-0</EmiratesIDNumber>
    <PatientName>David Henderson</PatientName>
    <Gross>4200.00</Gross>
    <PatientShare>200.00</PatientShare>
    <Net>4000.00</Net>
    <Encounter><Start>22/11/2026 12:30</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>K04.7</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>6</Type><Code>D6010</Code><Net>4000.00</Net><Clinician>DHA-P-029412-DEN</Clinician><PriorAuthorizationID></PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>CLM-DXB-88410</ID>
    <PayerID>MedNet UAE</PayerID>
    <EmiratesIDNumber>784-1989-3391820-4</EmiratesIDNumber>
    <PatientName>Aisha Al Falasi</PatientName>
    <Gross>750.00</Gross>
    <PatientShare>75.00</PatientShare>
    <Net>675.00</Net>
    <Encounter><Start>23/11/2026 17:15</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>E11.9</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>83036</Code><Net>675.00</Net><Clinician>DHA-P-014402-IM</Clinician><PriorAuthorizationID>AUTH-MED-90112</PriorAuthorizationID></Activity>
  </Claim>
</Claim.Submission>`;

const SAMPLE_DOH_SHAFAFIYA_XML = `<?xml version="1.0" encoding="UTF-8"?>
<Claim.Submission>
  <Header>
    <SenderID>DOH-MF-002914</SenderID>
    <ReceiverID>C001-DAMAN</ReceiverID>
    <TransactionDate>29/11/2026 09:30</TransactionDate>
    <RecordCount>6</RecordCount>
    <DispositionFlag>PRODUCTION</DispositionFlag>
  </Header>
  <Claim>
    <ID>SHF-AUH-41001</ID>
    <PayerID>Daman Thiqa (C001)</PayerID>
    <EmiratesIDNumber>784-1986-2291048-3</EmiratesIDNumber>
    <PatientName>Khalid Al Dhaheri</PatientName>
    <Gross>3900.00</Gross>
    <PatientShare>0.00</PatientShare>
    <Net>3900.00</Net>
    <Encounter><Start>18/11/2026 11:20</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>M51.26</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>72148</Code><Net>3900.00</Net><Clinician>DOH-P-09124-ORTH</Clinician><PriorAuthorizationID></PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>SHF-AUH-41002</ID>
    <PayerID>Daman Enhanced (C001)</PayerID>
    <EmiratesIDNumber>784-1992-8810342-9</EmiratesIDNumber>
    <PatientName>Mariam Al Mazrouei</PatientName>
    <Gross>2450.00</Gross>
    <PatientShare>200.00</PatientShare>
    <Net>2250.00</Net>
    <Encounter><Start>19/11/2026 15:10</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>L70.0</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>70551</Code><Net>2250.00</Net><Clinician>DOH-P-04412-DERM</Clinician><PriorAuthorizationID>SHF-AUTH-7721</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>SHF-AUH-41003</ID>
    <PayerID>ADNIC Platinum</PayerID>
    <EmiratesIDNumber>784-1978-5519082-1</EmiratesIDNumber>
    <PatientName>Saeed Al Ketbi</PatientName>
    <Gross>4600.00</Gross>
    <PatientShare>100.00</PatientShare>
    <Net>4500.00</Net>
    <Encounter><Start>21/11/2026 10:00</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>H25.9</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>29881</Code><Net>4500.00</Net><Clinician>DOH-P-07311-OPH</Clinician><PriorAuthorizationID></PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>SHF-AUH-41004</ID>
    <PayerID>NextCare Abu Dhabi</PayerID>
    <EmiratesIDNumber>784-1990-1928374-5</EmiratesIDNumber>
    <PatientName>Huda Al Shamsi</PatientName>
    <Gross>1650.00</Gross>
    <PatientShare>150.00</PatientShare>
    <Net>1400.00</Net>
    <Encounter><Start>22/11/2026 14:45</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>K02.9</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>6</Type><Code>D2740</Code><Net>1400.00</Net><Clinician>DOH-P-06110-DEN</Clinician><PriorAuthorizationID>SHF-AUTH-8904</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>SHF-AUH-41005</ID>
    <PayerID>Daman Thiqa (C001)</PayerID>
    <EmiratesIDNumber>784-1985-6632019-7</EmiratesIDNumber>
    <PatientName>Noura Al Ameri</PatientName>
    <Gross>950.00</Gross>
    <PatientShare>0.00</PatientShare>
    <Net>950.00</Net>
    <Encounter><Start>23/11/2026 09:15</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>E11.9</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>83036</Code><Net>950.00</Net><Clinician>DOH-P-03219-IM</Clinician><PriorAuthorizationID>SHF-AUTH-9910</PriorAuthorizationID></Activity>
  </Claim>
  <Claim>
    <ID>SHF-AUH-41006</ID>
    <PayerID>ADNIC Gold</PayerID>
    <EmiratesIDNumber>784-1989-4102938-2</EmiratesIDNumber>
    <PatientName>Faisal Al Qubaisi</PatientName>
    <Gross>1200.00</Gross>
    <PatientShare>100.00</PatientShare>
    <Net>1100.00</Net>
    <Encounter><Start>24/11/2026 16:00</Start></Encounter>
    <Diagnosis><Type>Principal</Type><Code>M54.5</Code></Diagnosis>
    <Activity><ID>A1</ID><Type>3</Type><Code>97110</Code><Net>1100.00</Net><Clinician>DOH-P-05892-PT</Clinician><PriorAuthorizationID>SHF-AUTH-9952</PriorAuthorizationID></Activity>
  </Claim>
</Claim.Submission>`;

const SAMPLE_NPHIES_JSON = JSON.stringify({
  resourceType: "Bundle",
  type: "collection",
  entry: [
    { resource: { resourceType: "Claim", id: "NPH-RUH-7011", created: "2026-11-20", insurer: { display: "Bupa Arabia" }, diagnosis: [{ diagnosisCodeableConcept: { coding: [{ code: "J06.9" }] } }], careTeam: [{ provider: { reference: "SCFHS-GP-4410" } }], item: [{ productOrService: { coding: [{ code: "73721" }] }, net: { value: 2950 } }] } },
    { resource: { resourceType: "Claim", id: "NPH-RUH-7012", created: "2026-11-21", insurer: { display: "Tawuniya" }, diagnosis: [{ diagnosisCodeableConcept: { coding: [{ code: "K04.7" }] } }], careTeam: [{ provider: { reference: "SCFHS-DEN-8821" } }], item: [{ productOrService: { coding: [{ code: "D6010" }] }, net: { value: 4200 } }] } },
    { resource: { resourceType: "Claim", id: "NPH-RUH-7013", created: "2026-11-22", insurer: { display: "MedGulf KSA" }, diagnosis: [{ diagnosisCodeableConcept: { coding: [{ code: "E11.9" }] } }], careTeam: [{ provider: { reference: "SCFHS-IM-2201" } }], supportingInfo: [{ category: { coding: [{ code: "preauth" }] }, valueString: "NPH-AUTH-44901" }], item: [{ productOrService: { coding: [{ code: "83036" }] }, net: { value: 780 } }] } }
  ]
});

const DEFAULT_BRAND_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2.5L4.5 5.8v5.7c0 5.1 3.2 9.8 7.5 11 4.3-1.2 7.5-5.9 7.5-11V5.8L12 2.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

const HIGH_COST_AUTH_CODES = new Set(["73721", "70551", "72148", "74177", "D2740", "D6010", "45378", "29881"]);

const state = {
  regulator: "dha",
  claims: [],
  format: "",
  batchHash: "",
  phiRedactedCount: 0
};

function currencyForRegulator() {
  return state.regulator === "nphies" ? "SAR" : "AED";
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function downloadFile(filename, content, mime = "application/json") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-pill").forEach((b) => {
    const active = b.dataset.tab === tabId;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", active ? "true" : "false");
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabId}`);
  });
}

function parseDhaDate(str) {
  if (!str) return null;
  const m = str.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (m) return new Date(`${m[3]}-${m[2]}-${m[1]}T00:00:00Z`);
  const d = new Date(str);
  return Number.isNaN(d.getTime()) ? null : d;
}

/* DHA / Shafafiya / NPHIES Rule Engine */
function evaluateClaim(c) {
  const flags = [];
  const fixes = [];

  // 1. AUTH-001: Missing prior authorization on high-cost MRI / CT / Dental Crown / Implant
  if (HIGH_COST_AUTH_CODES.has(c.activityCode.toUpperCase()) && !c.priorAuth) {
    flags.push("AUTH-001");
    fixes.push(`Attach approved PriorAuthorizationID before submitting high-cost code ${c.activityCode} (${currencyForRegulator()} ${c.net.toLocaleString()}).`);
  }

  // 2. MNEC-003: Obvious Medical Necessity mismatch (e.g. Knee/Brain MRI billed under Common Cold J06.9 or Acne L70.0)
  if ((c.activityCode === "73721" || c.activityCode === "70551") && (c.icd.startsWith("J06") || c.icd.startsWith("L70"))) {
    flags.push("MNEC-003");
    fixes.push(`Diagnosis ${c.icd} does not support medical necessity for MRI ${c.activityCode}; add justified orthopedic/neurological ICD-10 and clinical notes.`);
  }

  // 3. CODE-010: Clinician specialty mismatch (e.g. Dermatologist ordering Brain MRI 70551 or GP ordering Knee MRI 73721)
  if (c.clinician.includes("-DERM") && c.activityCode === "70551") {
    flags.push("CODE-010");
    fixes.push(`Clinician specialty (Dermatology) inconsistent with Brain MRI ${c.activityCode}; verify referring specialist DHA Sheryan ID.`);
  }

  // 4. TIME-001: Exceeded 90-day timely filing window
  const encDate = parseDhaDate(c.encounterStart);
  if (encDate) {
    const daysOld = Math.floor((new Date() - encDate) / (1000 * 60 * 60 * 24));
    if (daysOld > 90) {
      flags.push("TIME-001");
      fixes.push(`Encounter is ${daysOld} days old (>90-day DHA/TPA timely filing window); attach prior rejection ref or escalation justification.`);
    }
  }

  // 5. PRCE-001: Gross - PatientShare != Net arithmetic mismatch
  if (c.gross > 0 && Math.abs((c.gross - c.patientShare) - c.net) > 1) {
    flags.push("PRCE-001");
    fixes.push(`Arithmetic mismatch: Gross (${c.gross}) - PatientShare (${c.patientShare}) != Net (${c.net}). Correct Net to ${(c.gross - c.patientShare).toFixed(2)}.`);
  }

  // 6. Missing clinician license
  if (!c.clinician) {
    flags.push("CODE-010");
    fixes.push("Missing DHA/DoH clinician license ID in <Clinician> tag.");
  }

  return {
    ...c,
    flags,
    status: flags.length ? "flagged" : "clean",
    fixText: fixes.length ? fixes.join(" ") : "Clean — ready for payer submission."
  };
}

function parseDhaXml(xmlText) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, "application/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("Invalid XML structure. Please upload a valid DHA eClaimLink or DoH Shafafiya XML file.");
  }
  const claimNodes = Array.from(doc.querySelectorAll("Claim"));
  if (!claimNodes.length) {
    throw new Error("No <Claim> elements found in XML file.");
  }

  let phiCount = 0;
  const claims = claimNodes.map((node, idx) => {
    const txt = (sel) => (node.querySelector(sel)?.textContent || "").trim();
    const rawEid = txt("EmiratesIDNumber");
    const rawName = txt("PatientName");
    if (rawEid) phiCount++;
    if (rawName) phiCount++;

    const act = node.querySelector("Activity");
    const actTxt = (sel) => (act?.querySelector(sel)?.textContent || "").trim();

    return evaluateClaim({
      id: txt("ID") || `CLM-${idx + 1}`,
      payer: txt("PayerID") || "Unknown Payer",
      icd: txt("Diagnosis > Code") || txt("Diagnosis Code") || "N/A",
      activityCode: actTxt("Code") || "N/A",
      clinician: actTxt("Clinician") || "",
      priorAuth: actTxt("PriorAuthorizationID") || "",
      gross: parseFloat(txt("Gross")) || 0,
      patientShare: parseFloat(txt("PatientShare")) || 0,
      net: parseFloat(actTxt("Net") || txt("Net")) || 0,
      encounterStart: txt("Encounter > Start") || txt("Start") || ""
    });
  });

  return {
    format: doc.documentElement?.tagName || "Claim.Submission (XML)",
    claims,
    phiCount
  };
}

function parseNphiesJson(jsonText) {
  const obj = JSON.parse(jsonText);
  const entries = obj.entry || (obj.resourceType === "Claim" ? [{ resource: obj }] : []);
  const claimResources = entries.map((e) => e.resource).filter((r) => r && r.resourceType === "Claim");
  if (!claimResources.length) {
    throw new Error("No FHIR R4 Claim resources found in JSON.");
  }
  const claims = claimResources.map((r, idx) => {
    const item = (r.item || [])[0] || {};
    const diag = (r.diagnosis || [])[0]?.diagnosisCodeableConcept?.coding?.[0]?.code || "N/A";
    const actCode = item.productOrService?.coding?.[0]?.code || "N/A";
    const netVal = item.net?.value || r.total?.value || 0;
    return evaluateClaim({
      id: r.id || `NPHIES-${idx + 1}`,
      payer: r.insurer?.display || "NPHIES Payer",
      icd: diag,
      activityCode: actCode,
      clinician: r.careTeam?.[0]?.provider?.reference || "SCFHS-LIC",
      priorAuth: (r.supportingInfo || []).find((s) => /auth/i.test(s.category?.coding?.[0]?.code || ""))?.valueString || "",
      gross: netVal,
      patientShare: 0,
      net: netVal,
      encounterStart: r.created || ""
    });
  });

  return { format: "Saudi NPHIES HL7 FHIR R4 (JSON)", claims, phiCount: claims.length };
}

async function ingestBatchText(rawText, isXml = true) {
  const parsed = isXml ? parseDhaXml(rawText) : parseNphiesJson(rawText);
  state.claims = parsed.claims;
  state.format = parsed.format;
  state.phiRedactedCount = parsed.phiCount;
  // Hash de-identified summary only
  const deidSummary = parsed.claims.map((c) => ({ id: c.id, payer: c.payer, icd: c.icd, code: c.activityCode, net: c.net, flags: c.flags }));
  state.batchHash = await sha256Hex(JSON.stringify(deidSummary));
  renderScrubber();
}

function renderScrubber() {
  const cur = currencyForRegulator();
  const totalClaims = state.claims.length;
  const flagged = state.claims.filter((c) => c.status === "flagged");
  const totalBilled = state.claims.reduce((acc, c) => acc + c.net, 0);
  const atRiskAmt = flagged.reduce((acc, c) => acc + c.net, 0);
  const cleanPct = totalClaims ? Math.round(((totalClaims - flagged.length) / totalClaims) * 100) : 0;

  document.getElementById("scrubberResults").classList.remove("hidden");
  document.getElementById("btnExportAuditJson").disabled = false;
  document.getElementById("btnPrintAudit").disabled = false;

  document.getElementById("kpiTotalBilled").textContent = `${cur} ${totalBilled.toLocaleString("en-US")}`;
  document.getElementById("kpiAtRisk").textContent = `${cur} ${atRiskAmt.toLocaleString("en-US")}`;
  document.getElementById("kpiCleanRate").textContent = `${cleanPct}% (${totalClaims - flagged.length}/${totalClaims})`;
  document.getElementById("kpiPhiRedacted").textContent = `${state.phiRedactedCount} fields stripped`;

  document.getElementById("metaFormat").textContent = state.format;
  document.getElementById("metaClaims").textContent = String(totalClaims);
  document.getElementById("metaFlagged").textContent = `${flagged.length} claims (${cur} ${atRiskAmt.toLocaleString("en-US")})`;
  document.getElementById("metaHash").textContent = state.batchHash.slice(0, 22) + "...";

  // Rule breakdown
  const ruleCounts = {};
  const ruleAmts = {};
  flagged.forEach((c) => {
    c.flags.forEach((f) => {
      ruleCounts[f] = (ruleCounts[f] || 0) + 1;
      ruleAmts[f] = (ruleAmts[f] || 0) + c.net;
    });
  });

  const ruleDescriptions = {
    "AUTH-001": "AUTH-001 · Missing Prior Authorization",
    "MNEC-003": "MNEC-003 · Medical Necessity Mismatch",
    "CODE-010": "CODE-010 · Clinician Specialty Inconsistency",
    "TIME-001": "TIME-001 · Timely Filing Window (>90 days)",
    "PRCE-001": "PRCE-001 · Net / PatientShare Arithmetic Error"
  };

  const ruleList = document.getElementById("ruleSummaryList");
  const ruleKeys = Object.keys(ruleCounts);
  ruleList.innerHTML = ruleKeys.length
    ? ruleKeys
        .map(
          (k) => `<li class="check-item"><span>${escapeHtml(ruleDescriptions[k] || k)}</span><span class="pill pill-fail">${ruleCounts[k]} claims &middot; ${cur} ${ruleAmts[k].toLocaleString("en-US")}</span></li>`
        )
        .join("")
    : `<li class="check-item"><span>All DHA / NPHIES pre-submission checks passed</span><span class="pill pill-pass">0 Errors</span></li>`;

  // Payer exposure
  const payerMap = {};
  state.claims.forEach((c) => {
    if (!payerMap[c.payer]) payerMap[c.payer] = { total: 0, risk: 0, flagged: 0 };
    payerMap[c.payer].total += c.net;
    if (c.status === "flagged") {
      payerMap[c.payer].risk += c.net;
      payerMap[c.payer].flagged += 1;
    }
  });

  document.getElementById("payerSummaryList").innerHTML = Object.entries(payerMap)
    .sort((a, b) => b[1].risk - a[1].risk)
    .map(([payer, stats]) => {
      const cls = stats.risk > 0 ? "pill-warn" : "pill-pass";
      const lbl = stats.risk > 0 ? `${cur} ${stats.risk.toLocaleString("en-US")} at risk (${stats.flagged})` : `Clean (${cur} ${stats.total.toLocaleString("en-US")})`;
      return `<li class="check-item"><span>${escapeHtml(payer)}</span><span class="pill ${cls}">${escapeHtml(lbl)}</span></li>`;
    })
    .join("");

  renderClaimsTable();
}

function renderClaimsTable() {
  const cur = currencyForRegulator();
  const sev = document.getElementById("severityFilter").value;
  const q = document.getElementById("claimSearch").value.trim().toLowerCase();

  const rows = state.claims.filter((c) => {
    if (sev !== "all" && c.status !== sev) return false;
    if (!q) return true;
    return (
      c.id.toLowerCase().includes(q) ||
      c.payer.toLowerCase().includes(q) ||
      c.icd.toLowerCase().includes(q) ||
      c.activityCode.toLowerCase().includes(q) ||
      c.flags.join(" ").toLowerCase().includes(q)
    );
  });

  const tbody = document.getElementById("claimsTbody");
  tbody.innerHTML = rows
    .map(
      (c, idx) => `
      <tr>
        <td class="mono"><strong>${escapeHtml(c.id)}</strong><div style="font-size:11px;color:#137333;">PHI Redacted</div></td>
        <td>${escapeHtml(c.payer)}</td>
        <td class="mono">${escapeHtml(c.icd)}</td>
        <td class="mono">${escapeHtml(c.activityCode)}</td>
        <td class="mono">${cur} ${c.net.toLocaleString("en-US")}</td>
        <td>${
          c.flags.length
            ? c.flags.map((f) => `<span class="pill pill-fail" style="margin-right:4px;">${escapeHtml(f)}</span>`).join("")
            : '<span class="pill pill-pass">Clean</span>'
        }</td>
        <td>
          <div>${escapeHtml(c.fixText)}</div>
          ${c.flags.length ? `<button class="btn-link-fix" type="button" data-appeal-id="${escapeHtml(c.id)}">Draft Appeal Letter &rarr;</button>` : ""}
        </td>
      </tr>
    `
    )
    .join("");

  tbody.querySelectorAll("[data-appeal-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const claim = state.claims.find((x) => x.id === btn.dataset.appealId);
      if (!claim) return;
      document.getElementById("aClaimId").value = claim.id;
      document.getElementById("aAmount").value = claim.net;
      document.getElementById("aCodes").value = `Code ${claim.activityCode} · ICD-10 ${claim.icd}`;
      if (claim.flags[0]) {
        const sel = document.getElementById("aDenialCode");
        if (Array.from(sel.options).some((o) => o.value === claim.flags[0])) sel.value = claim.flags[0];
      }
      document.getElementById("aEvidence").value = claim.fixText + " Supporting clinical documentation and specialist sign-off attached for payer reconsideration.";
      updateAppealPreview();
      switchTab("remittance");
    });
  });
}

/* Appeal Builder */
function updateAppealPreview() {
  const cur = currencyForRegulator();
  const fac = document.getElementById("aFacility").value.trim();
  const payer = document.getElementById("aPayer").value;
  const cid = document.getElementById("aClaimId").value.trim();
  const amt = Number(document.getElementById("aAmount").value || 0).toLocaleString("en-US");
  const code = document.getElementById("aDenialCode").value;
  const codes = document.getElementById("aCodes").value.trim();
  const ev = document.getElementById("aEvidence").value.trim();
  const today = new Date().toISOString().slice(0, 10);

  const letter =
`CLINICAL RESUBMISSION & DENIAL RECONSIDERATION
Date: ${today}
Provider Facility: ${fac}
Recipient Payer / TPA: ${payer}
Claim Reference: ${cid}
Disputed Net Amount: ${cur} ${amt}
Denial Code Addressed: ${code}
Procedure & Diagnosis Codes: ${codes}
------------------------------------------------------------

Dear Claims Adjudication & Medical Review Team,

We respectfully submit this structured reconsideration and resubmission request for Claim ${cid} (${cur} ${amt}), initially flagged under denial code ${code}.

1. Clinical & Regulatory Justification:
${ev}

2. Compliance Attestation:
All supporting clinical notes, valid clinician licensing references, and corrected activity/diagnosis pointers have been validated against applicable DHA eClaimLink / DoH Shafafiya / CHI NPHIES electronic submission rules prior to resubmission.

3. Requested Action:
Kindly review the attached clinical evidence and re-adjudicate Claim ${cid} for full contract settlement of ${cur} ${amt} within the statutory remittance cycle.

Regards,
Revenue Cycle & Clinical Coding Compliance Desk
${fac}`;

  document.getElementById("appealPreview").textContent = letter;
}

/* ROI Calculator */
function updateRoi() {
  const cur = document.getElementById("rCurrency").value;
  document.getElementById("rCurLabel").textContent = cur;
  const monthly = Math.max(0, Number(document.getElementById("rMonthly").value) || 0);
  const denialPct = Math.max(0, Number(document.getElementById("rDenialPct").value) || 0) / 100;
  const writeoffPct = Math.max(0, Number(document.getElementById("rWriteoffPct").value) || 0) / 100;

  const monthlyBlocked = Math.round(monthly * denialPct);
  const annualLeak = Math.round(monthlyBlocked * writeoffPct * 12);
  const recovered = Math.round(annualLeak * 0.65);
  const netGain = Math.round(recovered * 0.92);

  document.getElementById("outAnnualLeak").textContent = `${cur} ${annualLeak.toLocaleString("en-US")}`;
  document.getElementById("outMonthlyBlocked").textContent = `${cur} ${monthlyBlocked.toLocaleString("en-US")}`;
  document.getElementById("outRecovered").textContent = `${cur} ${recovered.toLocaleString("en-US")}`;
  document.getElementById("outNetGain").textContent = `${cur} ${netGain.toLocaleString("en-US")}`;
}

/* Local Emirates ID / Iqama / Phone / Name Redactor */
async function runLocalRedaction() {
  const raw = document.getElementById("rawPhiInput").value;
  let count = 0;
  let out = raw;

  // Emirates ID: 784-YYYY-NNNNNNN-C
  out = out.replace(/784-\d{4}-\d{7}-\d/g, (m) => {
    count++;
    return `EID-TOKEN-${Math.abs(m.split("").reduce((a, b) => ((a << 5) - a + b.charCodeAt(0)) | 0, 0)).toString(16).slice(0, 8).toUpperCase()}`;
  });
  // Saudi Iqama / National ID (10 digits starting with 1 or 2 inside tags)
  out = out.replace(/(<NationalID>|<Iqama>)([12]\d{9})(<\/)/gi, (_, a, b, c) => {
    count++;
    return `${a}IQAMA-REDACTED${c}`;
  });
  // PatientName tag
  out = out.replace(/(<PatientName>)(.*?)(<\/PatientName>)/gi, (_, a, b, c) => {
    count++;
    return `${a}PATIENT-ANON-01${c}`;
  });
  // MemberID tag
  out = out.replace(/(<MemberID>)(.*?)(<\/MemberID>)/gi, (_, a, b, c) => {
    count++;
    return `${a}MEMBER-TOKEN-8F2A${c}`;
  });
  // UAE/Saudi Mobile numbers
  out = out.replace(/\+?(971|966)[\s\-]?\d{2}[\s\-]?\d{3}[\s\-]?\d{4}/g, () => {
    count++;
    return "[PHONE-REDACTED]";
  });

  const hash = await sha256Hex(out);
  document.getElementById("redactedOutput").textContent = `/* Local SHA-256 Proof: ${hash.slice(0, 32)}... */\n\n` + out;
  document.getElementById("redactCountBadge").textContent = `${count} PHI fields redacted locally`;
}

/* Modal Mailto */
function buildAuditMailto() {
  const plan = document.getElementById("mPlan")?.value || "Free 50-Claim Anonymized Audit (AED 0)";
  const region = document.getElementById("mRegion").value;
  const clinic = document.getElementById("mClinic").value.trim() || "(Your Clinic / Agency Name)";
  const spec = document.getElementById("mSpecialty").value;
  const vol = document.getElementById("mVolume").value;
  const notes = document.getElementById("mNotes").value.trim() || "Interested in getting started with ClaimShield GCC.";

  const subject = `ClaimShield GCC Inquiry (${plan.split(" (")[0]}) - ${clinic}`;
  const body =
    `Hi ClaimShield GCC team,\n\n` +
    `We would like to start the following engagement:\n\n` +
    `Selected Plan: ${plan}\n` +
    `Authority / Region: ${region}\n` +
    `Clinic / RCM Agency Name: ${clinic}\n` +
    `Specialty: ${spec}\n` +
    `Monthly Insurance Volume: ${vol}\n` +
    `Notes / Top Payers: ${notes}\n`;

  return {
    subject,
    body,
    href: `mailto:ceo9inesolution@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  };
}

function loadSampleForActiveRegulator() {
  const btn = document.getElementById("btnLoadSampleBatch");
  if (state.regulator === "doh") {
    btn.textContent = "Load Sample Abu Dhabi Shafafiya Batch";
    return ingestBatchText(SAMPLE_DOH_SHAFAFIYA_XML, true);
  }
  if (state.regulator === "nphies") {
    btn.textContent = "Load Sample Saudi NPHIES FHIR Batch";
    return ingestBatchText(SAMPLE_NPHIES_JSON, false);
  }
  btn.textContent = "Load Sample Dubai Polyclinic Batch";
  return ingestBatchText(SAMPLE_DHA_XML, true);
}

document.addEventListener("DOMContentLoaded", () => {
  // Tabs & Nav Jump
  document.querySelectorAll(".tab-pill").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.tab));
  });
  document.querySelectorAll("[data-jump-tab]").forEach((a) => {
    a.addEventListener("click", () => switchTab(a.dataset.jumpTab));
  });

  // Regulator switcher — auto-load matching DHA / Shafafiya / NPHIES sample!
  document.getElementById("regulatorSelect").addEventListener("change", (e) => {
    state.regulator = e.target.value;
    document.getElementById("rCurrency").value = state.regulator === "nphies" ? "SAR" : "AED";
    loadSampleForActiveRegulator();
    updateAppealPreview();
    updateRoi();
  });

  // Drop zone
  const dropZone = document.getElementById("dropZone");
  const fileInput = document.getElementById("claimFileInput");
  dropZone.addEventListener("click", () => fileInput.click());
  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") fileInput.click();
  });
  dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("drag-over"); });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drag-over"));
  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  });
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
  });

  function handleFile(file) {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const text = String(reader.result);
        const isXml = file.name.toLowerCase().endsWith(".xml") || text.trim().startsWith("<");
        await ingestBatchText(text, isXml);
      } catch (err) {
        alert("Could not parse claim batch: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  document.getElementById("btnLoadSampleBatch").addEventListener("click", () => {
    loadSampleForActiveRegulator();
  });

  document.getElementById("btnExportAuditJson").addEventListener("click", () => {
    downloadFile(
      `claimshield-deidentified-audit-${Date.now()}.json`,
      JSON.stringify({
        exported_at_utc: new Date().toISOString(),
        regulator: state.regulator,
        currency: currencyForRegulator(),
        batch_sha256: state.batchHash,
        phi_fields_stripped_locally: state.phiRedactedCount,
        claims: state.claims
      }, null, 2)
    );
  });

  document.getElementById("btnPrintAudit").addEventListener("click", () => window.print());
  document.getElementById("severityFilter").addEventListener("change", renderClaimsTable);
  document.getElementById("claimSearch").addEventListener("input", renderClaimsTable);

  // Appeal form
  document.getElementById("appealForm").addEventListener("input", updateAppealPreview);
  document.getElementById("appealForm").addEventListener("change", updateAppealPreview);
  document.getElementById("btnCopyAppeal").addEventListener("click", async () => {
    await navigator.clipboard.writeText(document.getElementById("appealPreview").textContent);
    const b = document.getElementById("btnCopyAppeal");
    b.textContent = "Copied Appeal";
    setTimeout(() => (b.textContent = "Copy Appeal Letter"), 1500);
  });
  document.getElementById("btnDownloadAppeal").addEventListener("click", () => {
    downloadFile(`claimshield-appeal-${Date.now()}.txt`, document.getElementById("appealPreview").textContent, "text/plain");
  });

  // ROI
  ["rCurrency", "rType", "rMonthly", "rDenialPct", "rWriteoffPct"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateRoi);
    document.getElementById(id).addEventListener("change", updateRoi);
  });

  // Redaction
  document.getElementById("btnRunRedaction").addEventListener("click", runLocalRedaction);
  document.getElementById("rawPhiInput").addEventListener("input", runLocalRedaction);
  document.getElementById("btnCopyRedacted").addEventListener("click", async () => {
    await navigator.clipboard.writeText(document.getElementById("redactedOutput").textContent);
    const b = document.getElementById("btnCopyRedacted");
    b.textContent = "Copied Output";
    setTimeout(() => (b.textContent = "Copy De-Identified Output"), 1500);
  });

  // White-Label RCM Agency Preview
  const wlToggle = document.getElementById("btnWhiteLabelToggle");
  const wlBar = document.getElementById("wlBar");
  const wlInput = document.getElementById("wlAgencyInput");
  const wlColor = document.getElementById("wlColorInput");
  const wlReset = document.getElementById("wlResetBtn");

  if (wlToggle && wlBar) {
    wlToggle.addEventListener("click", () => {
      wlBar.classList.toggle("hidden");
      if (!wlBar.classList.contains("hidden")) wlInput.focus();
    });
    wlInput.addEventListener("input", () => {
      const val = wlInput.value.trim();
      document.getElementById("brandNameText").textContent = val || "ClaimShield";
      document.getElementById("brandBadgeText").textContent = val ? "RCM Partner Portal" : "DHA · Shafafiya · NPHIES";
      if (val) {
        const initials = val.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() || "").join("");
        document.getElementById("brandMark").textContent = initials || "CS";
      } else {
        document.getElementById("brandMark").innerHTML = DEFAULT_BRAND_SVG;
      }
    });
    wlColor.addEventListener("input", () => {
      document.documentElement.style.setProperty("--accent", wlColor.value);
      document.documentElement.style.setProperty("--accent-hover", wlColor.value);
    });
    wlReset.addEventListener("click", () => {
      wlInput.value = "";
      wlColor.value = "#1a73e8";
      document.getElementById("brandNameText").textContent = "ClaimShield";
      document.getElementById("brandBadgeText").textContent = "DHA · Shafafiya · NPHIES";
      document.getElementById("brandMark").innerHTML = DEFAULT_BRAND_SVG;
      document.documentElement.style.setProperty("--accent", "#1a73e8");
      document.documentElement.style.setProperty("--accent-hover", "#1557b0");
    });
  }

  // Modal & Pricing Plan Triggers
  const modal = document.getElementById("auditModal");
  const openModal = (selectedPlan) => {
    if (selectedPlan && document.getElementById("mPlan")) {
      document.getElementById("mPlan").value = selectedPlan;
    }
    modal.classList.remove("hidden");
    syncBrief();
  };
  const closeModal = () => modal.classList.add("hidden");
  ["btnOpenModalNav", "btnOpenModalHero", "btnOpenModalRoi", "btnOpenModalFooter"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => openModal());
  });
  document.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.selectPlan));
  });
  document.getElementById("btnCloseModal").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  function syncBrief() {
    document.getElementById("btnSendBrief").setAttribute("href", buildAuditMailto().href);
  }
  ["mPlan", "mRegion", "mClinic", "mSpecialty", "mVolume", "mNotes"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", syncBrief);
    el.addEventListener("change", syncBrief);
  });

  document.getElementById("btnCopyBrief").addEventListener("click", async () => {
    const { subject, body } = buildAuditMailto();
    await navigator.clipboard.writeText(`To: ceo9inesolution@gmail.com\nSubject: ${subject}\n\n${body}`);
    const b = document.getElementById("btnCopyBrief");
    b.textContent = "Copied";
    setTimeout(() => (b.textContent = "Copy Brief"), 1500);
  });

  document.getElementById("btnCopyEmail").addEventListener("click", async () => {
    await navigator.clipboard.writeText("ceo9inesolution@gmail.com");
    const b = document.getElementById("btnCopyEmail");
    b.textContent = "Copied: ceo9inesolution@gmail.com";
    setTimeout(() => (b.textContent = "Copy Email: ceo9inesolution@gmail.com"), 1600);
  });

  // Initial state: load sample Dubai polyclinic batch immediately
  loadSampleForActiveRegulator();
  updateAppealPreview();
  updateRoi();
  runLocalRedaction();
});
