import fs from "node:fs";

const sourcePath = process.argv[2];
const outputPath = process.argv[3];
if (!sourcePath) {
  console.error("Usage: node extract_rsc_schema.mjs RSC_RESPONSE_FILE");
  process.exit(2);
}

const source = fs.readFileSync(sourcePath, "utf8");
const records = new Map();
for (const line of source.split(/\r?\n/)) {
  const match = line.match(/^([0-9a-z]+):(.*)$/);
  if (!match) continue;
  try {
    records.set(match[1], JSON.parse(match[2]));
  } catch {
    // Next.js RSC control rows are not all standalone JSON values.
  }
}

function parseCompositeRecord(start) {
  const opening = source[start];
  if (opening !== "[" && opening !== "{") return null;
  const expectedClose = opening === "[" ? "]" : "}";
  const stack = [expectedClose];
  let inString = false;
  let escaped = false;
  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') {
      inString = true;
      continue;
    }
    if (character === "[") stack.push("]");
    else if (character === "{") stack.push("}");
    else if (character === "]" || character === "}") {
      if (stack.at(-1) !== character) return null;
      stack.pop();
      if (stack.length === 0) {
        try {
          return JSON.parse(source.slice(start, index + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

const recordPattern = /([0-9a-z]+):(?=[\[{])/g;
for (const match of source.matchAll(recordPattern)) {
  const value = parseCompositeRecord(match.index + match[0].length);
  if (value !== null) records.set(match[1], value);
}

const schemaObjects = [];
const messageCatalogs = [];
const codeLabels = {};
const seen = new Set();
function walk(value, path = "$") {
  if (!value || typeof value !== "object" || seen.has(value)) return;
  seen.add(value);
  if (Array.isArray(value)) {
    value.forEach((item, index) => walk(item, `${path}[${index}]`));
    return;
  }
  const keys = Object.keys(value);
  if (typeof value.code === "string" && typeof value.name === "string") {
    codeLabels[value.code] = value.name;
  }
  if (keys.filter((key) => key.startsWith("formOption.")).length >= 10) {
    messageCatalogs.push(value);
  }
  if (Array.isArray(value.visaGroups)) schemaObjects.push({ path, value });
  for (const [key, item] of Object.entries(value)) walk(item, `${path}.${key}`);
}

for (const [id, value] of records) walk(value, `$record[${id}]`);

function collectFields(value, fields = [], path = "form") {
  if (!value || typeof value !== "object") return fields;
  if (!Array.isArray(value) && typeof value.key === "string" && typeof value.type === "string") {
    fields.push({ ...value, schemaPath: path });
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectFields(item, fields, `${path}[${index}]`));
  } else {
    for (const [key, item] of Object.entries(value)) collectFields(item, fields, `${path}.${key}`);
  }
  return fields;
}

const summaries = schemaObjects.map(({ path, value }) => {
  const fields = collectFields(value.form);
  return {
    path,
    keys: Object.keys(value),
    defaultCountry: value.defaultCountry,
    applicantKeys: Object.keys(value.applicant ?? {}),
    formKeys: Object.keys(value.form ?? {}),
    fieldCount: fields.length,
    fieldSample: fields.slice(0, 8).map((field) => ({
      key: field.key,
      type: field.type,
      required: field.required,
      initialValue: field.initialValue,
      optionCount: field.options?.length ?? 0,
    })),
    visaGroups: value.visaGroups.map((group) => ({
      category: group.category,
      name: group.name,
      childCount: group.children?.length ?? 0,
      childKeys: Object.keys(group.children?.[0] ?? {}),
    })),
  };
});

const directMessages = {};
const messagePattern = /"((?:\\.|[^"\\])+)":\[\{"type":0,"value":"((?:\\.|[^"\\])*)"\}\]/g;
for (const match of source.matchAll(messagePattern)) {
  try {
    const key = JSON.parse(`"${match[1]}"`);
    const value = JSON.parse(`"${match[2]}"`);
    directMessages[key] = value;
  } catch {
    // Ignore malformed translation fragments and retain the raw enum value.
  }
}
const messages = Object.assign({}, ...messageCatalogs, directMessages);
function messageText(key) {
  const parts = messages[key];
  if (typeof parts === "string") return parts || null;
  if (!Array.isArray(parts)) return null;
  const text = parts.map((part) => part?.value ?? "").join("").trim();
  return text || null;
}

if (outputPath && schemaObjects[0]) {
  const { path, value } = schemaObjects[0];
  const fields = collectFields(value.form);
  const normalized = {
    source: {
      rscResponse: sourcePath,
      schemaPath: path,
    },
    context: {
      applicantId: value.applicant?.id ?? null,
      applicantType: value.applicant?.type ?? null,
      applicantSubType: value.applicant?.subType ?? null,
      isDraft: value.applicant?.isDraft ?? null,
      defaultCountry: value.defaultCountry ?? null,
      referenceNumberExample: value.referenceNumberExample ?? null,
      hideVisaSelector: value.hideVisaSelector ?? null,
      mobileIdentityVerificationEnabled: value.mobileIdentityVerificationEnabled ?? null,
    },
    fields: fields.map((field) => ({
      key: field.key,
      label: messageText(`formField.${field.key}.label`),
      placeholder: messageText(`formField.${field.key}.placeholder`),
      type: field.type,
      required: Boolean(field.required),
      initialValue: field.initialValue ?? null,
      min: field.min === "$undefined" ? null : field.min ?? null,
      max: field.max === "$undefined" ? null : field.max ?? null,
      changeForm: Boolean(field.changeForm),
      schemaPath: field.schemaPath,
      protocolFormat: field.type === "date" ? "YYYY-MM-DD" : field.type === "radios" || field.type === "select" ? "enum value" : "string",
      options: (field.options ?? []).map((option) => ({
        value: option.value,
        label: messageText(`formOption.${option.value}`) ?? codeLabels[option.value] ?? option.label ?? String(option.value),
      })),
    })),
    visaGroups: value.visaGroups.map((group) => ({
      category: group.category,
      name: group.name,
      children: (group.children ?? []).map((child) => ({ ...child })),
    })),
  };
  fs.writeFileSync(outputPath, `${JSON.stringify(normalized, null, 2)}\n`, "utf8");
}

console.log(JSON.stringify(summaries, null, 2));
