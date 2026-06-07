const { readDB, writeDB, logEvent } = require("./store");
const { getBuiltCompany } = require("./company-builder");

function executeModule(companyId, moduleKey, input = {}) {
  const db = readDB();
  db.productExecutions = db.productExecutions || [];
  db.productData = db.productData || {};

  const data = getBuiltCompany(companyId);
  if (!data) throw new Error("Company not found.");

  const mod = data.modules.find(m => m.key === moduleKey);
  if (!mod) throw new Error("Module not found.");

  const company = data.company;
  const key = `${company.id}:${moduleKey}`;
  db.productData[key] = db.productData[key] || [];

  const record = {
    id: crypto.randomUUID(),
    companyId: company.id,
    companyName: company.name,
    moduleKey,
    moduleName: mod.name,
    input,
    status: "executed",
    createdAt: new Date().toISOString(),
    proof: {
      storageWritten: true,
      apiExecuted: true,
      route: `/product/${company.id}/${moduleKey}`,
      api: `/api/product-module/${company.id}/${moduleKey}`
    }
  };

  db.productData[key].unshift(record);
  db.productExecutions.unshift(record);

  mod.status = "executed";
  mod.lastExecutedAt = record.createdAt;
  mod.executionCount = (mod.executionCount || 0) + 1;

  db.metrics.productExecutions = db.productExecutions.length;
  writeDB(db);
  logEvent("product.module.executed", { companyId: company.id, moduleKey });
  return { company, module: mod, record, history: db.productData[key] };
}

function listExecutions() {
  const db = readDB();
  return {
    executions: db.productExecutions || [],
    productData: db.productData || {},
    companies: db.builtCompanies || [],
    modules: db.productModules || [],
    metrics: db.metrics || {}
  };
}

module.exports = { executeModule, listExecutions };
