const STORAGE_KEY = "stockflow-products-v1";
const RESTOCK_KEY = "stockflow-restocks-v1";
const STOCK_IN_KEY = "stockflow-stock-in-v1";
const ORDER_KEY = "stockflow-orders-v1";
const ACTIVITY_KEY = "stockflow-activities-v1";
const FIXED_PIN = "282201";
const BACKUP_KEY = "stockflow-last-backup-v1";
const DB_NAME = "stockflow-db";
const DB_VERSION = 1;
const DB_STORE = "state";
const DB_STATE_KEY = "stockflow-state-v1";
const APP_VERSION = "v52";
const BACKUP_SCHEMA_VERSION = 2;
const BACKUP_INTERVAL_DAYS = 3;
const EXPIRY_WARNING_DAYS = 14;
const BARCODE_SCAN_INTERVAL_MS = 80;
const ZXING_SCAN_INTERVAL_MS = 80;
const SCANNER_ZOOM_TARGET = 2.4;
const ZXING_HINT_POSSIBLE_FORMATS = 2;
const SCANNER_FORMATS = [
  "qr_code",
  "ean_13",
  "ean_8",
  "upc_a",
  "upc_e",
  "code_128",
  "code_39",
  "code_93",
  "codabar",
  "itf"
];
const SCANNER_VIEWS = new Set(["home", "inventory", "orders", "stockin", "restock"]);

let deferredInstallPrompt = null;

const els = {
  shell: document.querySelector(".shell"),
  rail: document.querySelector(".rail"),
  pinLock: document.querySelector("#pinLock"),
  pinTitle: document.querySelector("#pinTitle"),
  pinHelp: document.querySelector("#pinHelp"),
  pinInput: document.querySelector("#pinInput"),
  pinSubmitButton: document.querySelector("#pinSubmitButton"),
  pinCancelButton: document.querySelector("#pinCancelButton"),
  pinMessage: document.querySelector("#pinMessage"),
  todayLabel: document.querySelector("#todayLabel"),
  productCount: document.querySelector("#productCount"),
  toggleScanner: document.querySelector("#toggleScanner"),
  scannerVideo: document.querySelector("#scannerVideo"),
  scannerState: document.querySelector("#scannerState"),
  videoFrame: document.querySelector(".video-frame"),
  scanGuide: document.querySelector(".scan-guide"),
  scannerTools: document.querySelector("#scannerTools"),
  zoomRange: document.querySelector("#zoomRange"),
  torchButton: document.querySelector("#torchButton"),
  manualQr: document.querySelector("#manualQr"),
  manualScanButton: document.querySelector("#manualScanButton"),
  notifyButton: document.querySelector("#notifyButton"),
  alertList: document.querySelector("#alertList"),
  searchInput: document.querySelector("#searchInput"),
  inventorySearchInput: document.querySelector("#inventorySearchInput"),
  clearInventorySearchButton: document.querySelector("#clearInventorySearchButton"),
  workspace: document.querySelector(".workspace"),
  viewTabs: document.querySelectorAll(".view-tab"),
  installButton: document.querySelector("#installButton"),
  exportButton: document.querySelector("#exportButton"),
  csvExportButton: document.querySelector("#csvExportButton"),
  importFile: document.querySelector("#importFile"),
  pinButton: document.querySelector("#pinButton"),
  newProductButton: document.querySelector("#newProductButton"),
  undoButton: document.querySelector("#undoButton"),
  homeProductsCount: document.querySelector("#homeProductsCount"),
  homeLowCount: document.querySelector("#homeLowCount"),
  homeRestockCount: document.querySelector("#homeRestockCount"),
  homeExpiryCount: document.querySelector("#homeExpiryCount"),
  backupReminder: document.querySelector("#backupReminder"),
  backupReminderText: document.querySelector("#backupReminderText"),
  backupNowButton: document.querySelector("#backupNowButton"),
  backupExportButton: document.querySelector("#backupExportButton"),
  backupCsvButton: document.querySelector("#backupCsvButton"),
  backupStatusText: document.querySelector("#backupStatusText"),
  backupProductCount: document.querySelector("#backupProductCount"),
  backupActivityCount: document.querySelector("#backupActivityCount"),
  backupLastDate: document.querySelector("#backupLastDate"),
  importStatusText: document.querySelector("#importStatusText"),
  expiryList: document.querySelector("#expiryList"),
  activityList: document.querySelector("#activityList"),
  scanActionPanel: document.querySelector("#scanActionPanel"),
  scanActionTitle: document.querySelector("#scanActionTitle"),
  scanActionMeta: document.querySelector("#scanActionMeta"),
  quickStockInButton: document.querySelector("#quickStockInButton"),
  quickRestockButton: document.querySelector("#quickRestockButton"),
  quickEditButton: document.querySelector("#quickEditButton"),
  quickOrderButton: document.querySelector("#quickOrderButton"),
  productForm: document.querySelector("#productForm"),
  productId: document.querySelector("#productId"),
  photoPreview: document.querySelector("#photoPreview"),
  viewCurrentPhotoButton: document.querySelector("#viewCurrentPhotoButton"),
  photoCameraButton: document.querySelector("#photoCameraButton"),
  photoUploadButton: document.querySelector("#photoUploadButton"),
  photoCameraInput: document.querySelector("#photoCameraInput"),
  photoUploadInput: document.querySelector("#photoUploadInput"),
  nameInput: document.querySelector("#nameInput"),
  qrInput: document.querySelector("#qrInput"),
  quantityInput: document.querySelector("#quantityInput"),
  minStockInput: document.querySelector("#minStockInput"),
  targetStockInput: document.querySelector("#targetStockInput"),
  skuInput: document.querySelector("#skuInput"),
  unitInput: document.querySelector("#unitInput"),
  categoryInput: document.querySelector("#categoryInput"),
  categoryChoices: document.querySelectorAll(".category-choice"),
  expiryDateInput: document.querySelector("#expiryDateInput"),
  locationInput: document.querySelector("#locationInput"),
  supplierInput: document.querySelector("#supplierInput"),
  orderUrlInput: document.querySelector("#orderUrlInput"),
  notesInput: document.querySelector("#notesInput"),
  saveButton: document.querySelector("#saveButton"),
  productBackButton: document.querySelector("#productBackButton"),
  clearButton: document.querySelector("#clearButton"),
  deleteButton: document.querySelector("#deleteButton"),
  productList: document.querySelector("#productList"),
  sortSelect: document.querySelector("#sortSelect"),
  batchList: document.querySelector("#batchList"),
  productActivityList: document.querySelector("#productActivityList"),
  rowTemplate: document.querySelector("#productRowTemplate"),
  filters: document.querySelectorAll(".filter"),
  categoryChips: document.querySelector("#categoryChips"),
  restockQrInput: document.querySelector("#restockQrInput"),
  restockQtyInput: document.querySelector("#restockQtyInput"),
  restockNoteInput: document.querySelector("#restockNoteInput"),
  restockScanButton: document.querySelector("#restockScanButton"),
  restockAddButton: document.querySelector("#restockAddButton"),
  restockMessage: document.querySelector("#restockMessage"),
  restockProduct: document.querySelector("#restockProduct"),
  restockList: document.querySelector("#restockList"),
  clearRestockButton: document.querySelector("#clearRestockButton"),
  undoRestockClearButton: document.querySelector("#undoRestockClearButton"),
  restockBackButton: document.querySelector("#restockBackButton"),
  stockInCodeInput: document.querySelector("#stockInCodeInput"),
  stockInQtyInput: document.querySelector("#stockInQtyInput"),
  stockInNoteInput: document.querySelector("#stockInNoteInput"),
  stockInBatchInput: document.querySelector("#stockInBatchInput"),
  stockInExpiryInput: document.querySelector("#stockInExpiryInput"),
  stockInFindButton: document.querySelector("#stockInFindButton"),
  stockInAddButton: document.querySelector("#stockInAddButton"),
  stockInMessage: document.querySelector("#stockInMessage"),
  stockInProduct: document.querySelector("#stockInProduct"),
  stockInList: document.querySelector("#stockInList"),
  clearStockInButton: document.querySelector("#clearStockInButton"),
  stockInBackButton: document.querySelector("#stockInBackButton"),
  orderList: document.querySelector("#orderList"),
  orderedList: document.querySelector("#orderedList"),
  ordersBackButton: document.querySelector("#ordersBackButton"),
  orderPdfButton: document.querySelector("#orderPdfButton"),
  copyOrderListButton: document.querySelector("#copyOrderListButton"),
  undoOrderClearButton: document.querySelector("#undoOrderClearButton"),
  clearAllOrdersButton: document.querySelector("#clearAllOrdersButton"),
  photoViewer: document.querySelector("#photoViewer"),
  photoViewerBackButton: document.querySelector("#photoViewerBackButton"),
  photoViewerImage: document.querySelector("#photoViewerImage"),
  photoViewerTitle: document.querySelector("#photoViewerTitle"),
  photoViewerMeta: document.querySelector("#photoViewerMeta")
};

let products = loadProducts();
let restocks = loadRestocks();
let stockIns = loadStockIns();
let orders = loadOrders();
let activities = loadActivities();
let activeFilter = "all";
let activeCategory = "all";
let activeView = "home";
let undoSnapshot = null;
let currentPhoto = "";
let selectedScanProductId = "";
let pinUnlocked = false;
let lockWhenVisible = false;
let selectedRestockProductId = "";
let selectedStockInProductId = "";
let mediaPickerActive = false;
let hiddenLockTimer = null;
let scannerStream = null;
let scanTimer = null;
let scannerTrack = null;
let scannerBusy = false;
let zxingControls = null;
let torchOn = false;
let lastScan = "";
let emptyScanFrames = 0;

els.todayLabel.textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  day: "numeric",
  month: "short"
}).format(new Date());

registerAppShell();
hydrateSavedState();

function loadProducts() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return Array.isArray(stored) ? stored.map(normalizeProduct) : [];
  } catch {
    return [];
  }
}

function loadRestocks() {
  try {
    const stored = JSON.parse(localStorage.getItem(RESTOCK_KEY)) || [];
    return Array.isArray(stored) ? stored.map(normalizeRestock).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function loadStockIns() {
  try {
    const stored = JSON.parse(localStorage.getItem(STOCK_IN_KEY)) || [];
    return Array.isArray(stored) ? stored.map(normalizeStockIn).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function loadOrders() {
  try {
    const stored = JSON.parse(localStorage.getItem(ORDER_KEY)) || [];
    return Array.isArray(stored) ? stored.map(normalizeOrder).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function loadActivities() {
  try {
    const stored = JSON.parse(localStorage.getItem(ACTIVITY_KEY)) || [];
    return Array.isArray(stored) ? stored.map(normalizeActivity).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveProducts() {
  persistState();
}

function saveRestocks() {
  persistState();
}

function saveStockIns() {
  persistState();
}

function saveOrders() {
  persistState();
}

function saveActivities() {
  persistState();
}

function stateSnapshot() {
  return {
    app: "StockFlow",
    appVersion: APP_VERSION,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    products,
    restocks,
    stockIns,
    orders,
    activities,
    savedAt: new Date().toISOString()
  };
}

function saveLocalCopy(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("Local storage save failed", error);
    return false;
  }
}

function persistState() {
  saveLocalCopy(STORAGE_KEY, products);
  saveLocalCopy(RESTOCK_KEY, restocks);
  saveLocalCopy(STOCK_IN_KEY, stockIns);
  saveLocalCopy(ORDER_KEY, orders);
  saveLocalCopy(ACTIVITY_KEY, activities);
  saveIndexedState();
}

function openStockFlowDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(DB_STORE)) {
        request.result.createObjectStore(DB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveIndexedState() {
  try {
    const db = await openStockFlowDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put(stateSnapshot(), DB_STATE_KEY);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch (error) {
    console.warn("Device storage save failed", error);
    els.scannerState.textContent = "Storage warning: export backup";
  }
}

async function loadIndexedState() {
  try {
    const db = await openStockFlowDb();
    const state = await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const request = tx.objectStore(DB_STORE).get(DB_STATE_KEY);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    db.close();
    return state || null;
  } catch {
    return null;
  }
}

async function hydrateSavedState() {
  const state = await loadIndexedState();
  if (!state) {
    dedupeProducts({ persist: false });
    persistState();
    return;
  }

  if (Array.isArray(state.products)) products = state.products.map(normalizeProduct);
  if (Array.isArray(state.restocks)) restocks = state.restocks.map(normalizeRestock).filter(Boolean);
  if (Array.isArray(state.stockIns)) stockIns = state.stockIns.map(normalizeStockIn).filter(Boolean);
  if (Array.isArray(state.orders)) orders = state.orders.map(normalizeOrder).filter(Boolean);
  if (Array.isArray(state.activities)) activities = state.activities.map(normalizeActivity).filter(Boolean);
  const merged = dedupeProducts({ persist: false });
  if (merged) persistState();
  render();
}

function resetScannerReadiness(message = "") {
  lastScan = "";
  emptyScanFrames = 0;
  if (message) els.scannerState.textContent = message;
}

function viewHasScanner(view) {
  return SCANNER_VIEWS.has(view);
}

function makeId() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  return `product-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeCode(value) {
  return String(value || "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim()
    .replace(/\s+/g, "");
}

function codeKey(value) {
  return normalizeCode(value).toLowerCase();
}

function findProductByCode(code, excludedId = "") {
  const key = codeKey(code);
  if (!key) return null;
  return products.find((product) => product.id !== excludedId && codeKey(product.qrCode) === key) || null;
}

function productStatus(product) {
  return Number(product.quantity) < Number(product.minStock);
}

function orderTarget(product) {
  const minStock = Number(product.minStock || 0);
  const targetStock = Number(product.targetStock || 0);
  return Math.max(targetStock, minStock);
}

function suggestedOrderQuantity(product) {
  if (!productStatus(product)) return 0;
  return Math.max(1, orderTarget(product) - Number(product.quantity || 0));
}

function normalizeProduct(product) {
  product = product || {};
  const minStock = numberValue(firstValue(product.minStock, product.reorderBelow, product.reorder, 0));
  return {
    id: product.id || makeId(),
    name: String(product.name || "Unnamed product"),
    qrCode: normalizeCode(firstValue(product.qrCode, product.barcode, product.code, "")),
    quantity: numberValue(firstValue(product.quantity, product.stock, 0)),
    minStock,
    targetStock: numberValue(firstValue(product.targetStock, product.orderUpTo, minStock, 0)),
    sku: String(product.sku || ""),
    unit: String(product.unit || ""),
    category: String(product.category || ""),
    expiryDate: String(product.expiryDate || product.expiry || product.expirationDate || ""),
    location: String(product.location || ""),
    supplier: String(product.supplier || ""),
    orderUrl: String(product.orderUrl || product.orderLink || ""),
    notes: String(product.notes || ""),
    photo: String(product.photo || ""),
    batches: Array.isArray(product.batches) ? product.batches.map(normalizeBatch).filter(Boolean) : [],
    updatedAt: product.updatedAt || new Date().toISOString()
  };
}

function normalizeRestock(entry) {
  if (!entry) return null;
  return {
    id: entry.id || makeId(),
    productId: String(entry.productId || ""),
    name: String(entry.name || "Unnamed product"),
    qrCode: normalizeCode(entry.qrCode),
    quantity: numberValue(entry.quantity),
    unit: String(entry.unit || ""),
    note: String(entry.note || ""),
    status: entry.status === "collected" ? "collected" : "pending",
    createdAt: validDateString(entry.createdAt) || validDateString(entry.movedAt) || new Date().toISOString(),
    collectedAt: validDateString(entry.collectedAt) || ""
  };
}

function normalizeStockIn(entry) {
  if (!entry) return null;
  return {
    id: entry.id || makeId(),
    productId: String(entry.productId || ""),
    name: String(entry.name || "Unnamed product"),
    qrCode: normalizeCode(entry.qrCode),
    quantity: numberValue(entry.quantity),
    before: numberValue(entry.before),
    after: numberValue(entry.after),
    unit: String(entry.unit || ""),
    note: String(entry.note || ""),
    batchCode: String(entry.batchCode || entry.batch || ""),
    expiryDate: String(entry.expiryDate || entry.expiry || ""),
    createdAt: validDateString(entry.createdAt) || new Date().toISOString()
  };
}

function normalizeBatch(batch) {
  if (!batch) return null;
  return {
    id: batch.id || makeId(),
    quantity: Math.max(0, numberValue(batch.quantity)),
    batchCode: String(batch.batchCode || batch.batch || ""),
    expiryDate: String(batch.expiryDate || batch.expiry || ""),
    note: String(batch.note || ""),
    createdAt: validDateString(batch.createdAt) || new Date().toISOString()
  };
}

function normalizeOrder(order) {
  if (!order) return null;
  return {
    id: order.id || makeId(),
    productId: String(order.productId || ""),
    qrCode: normalizeCode(order.qrCode),
    name: String(order.name || "Unnamed product"),
    expectedDate: String(order.expectedDate || ""),
    orderedAt: validDateString(order.orderedAt) || new Date().toISOString()
  };
}

function normalizeActivity(activity) {
  if (!activity) return null;
  return {
    id: activity.id || makeId(),
    productId: String(activity.productId || ""),
    name: String(activity.name || ""),
    message: String(activity.message || ""),
    type: String(activity.type || "note"),
    createdAt: validDateString(activity.createdAt) || new Date().toISOString()
  };
}

function firstValue(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== "") ?? "";
}

function numberValue(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function validDateString(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

function dateValue(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function formatTimestamp(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No date";
  return new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    day: "numeric",
    month: "short"
  }).format(date);
}

function daysUntilExpiry(product) {
  if (!product.expiryDate) return null;
  const expiry = new Date(`${product.expiryDate}T23:59:59`);
  if (Number.isNaN(expiry.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((expiry - today) / 86400000);
}

function expiryStatus(product) {
  const days = daysUntilExpiry(product);
  if (days === null) return "";
  if (days < 0) return "expired";
  if (days <= EXPIRY_WARNING_DAYS) return "soon";
  return "";
}

function expiringProducts() {
  return products
    .filter((product) => ["expired", "soon"].includes(expiryStatus(product)))
    .sort((a, b) => daysUntilExpiry(a) - daysUntilExpiry(b));
}

function pendingRestocks() {
  return restocks.filter((entry) => entry.status !== "collected");
}

function categoryKey(value) {
  const category = String(value || "").trim();
  return category ? category.toLowerCase() : "uncategorized";
}

function syncCategoryChoices() {
  const active = categoryKey(els.categoryInput.value);
  els.categoryChoices.forEach((button) => {
    button.classList.toggle("active", categoryKey(button.dataset.category) === active);
  });
}

function setProductCategory(category) {
  els.categoryInput.value = category;
  syncCategoryChoices();
}

function backupAgeDays() {
  const lastBackup = localStorage.getItem(BACKUP_KEY);
  if (!lastBackup) return null;
  const backupDate = new Date(lastBackup);
  if (Number.isNaN(backupDate.getTime())) return null;
  return Math.floor((Date.now() - backupDate.getTime()) / 86400000);
}

function backupDue() {
  return products.length > 0 && (backupAgeDays() === null || backupAgeDays() >= BACKUP_INTERVAL_DAYS);
}

function cloneState() {
  return JSON.parse(JSON.stringify(stateSnapshot()));
}

function captureUndo(label) {
  undoSnapshot = { label, state: cloneState() };
  updateUndoButton();
}

function updateUndoButton() {
  if (!els.undoButton) return;
  els.undoButton.disabled = !undoSnapshot;
  els.undoButton.textContent = undoSnapshot ? `Undo ${undoSnapshot.label}` : "Undo";
  if (els.undoRestockClearButton) {
    const canUndoRestockClear = undoSnapshot?.label === "clear restock list";
    els.undoRestockClearButton.hidden = !canUndoRestockClear;
    els.undoRestockClearButton.disabled = !canUndoRestockClear;
  }
  if (els.undoOrderClearButton) {
    const canUndoOrderClear = undoSnapshot?.label === "clear orders";
    els.undoOrderClearButton.hidden = !canUndoOrderClear;
    els.undoOrderClearButton.disabled = !canUndoOrderClear;
  }
}

function restoreUndo() {
  if (!undoSnapshot) return;
  const label = undoSnapshot.label;
  const state = undoSnapshot.state;
  products = Array.isArray(state.products) ? state.products.map(normalizeProduct) : [];
  restocks = Array.isArray(state.restocks) ? state.restocks.map(normalizeRestock).filter(Boolean) : [];
  stockIns = Array.isArray(state.stockIns) ? state.stockIns.map(normalizeStockIn).filter(Boolean) : [];
  orders = Array.isArray(state.orders) ? state.orders.map(normalizeOrder).filter(Boolean) : [];
  activities = Array.isArray(state.activities) ? state.activities.map(normalizeActivity).filter(Boolean) : [];
  undoSnapshot = null;
  persistState();
  resetScannerReadiness(`Undid ${label}`);
  render();
}

function addActivity(type, product, message) {
  activities.unshift(normalizeActivity({
    id: makeId(),
    productId: product?.id || product?.productId || "",
    name: product?.name || "",
    type,
    message,
    createdAt: new Date().toISOString()
  }));
  activities = activities.slice(0, 160);
}

function mergeProductInto(target, source) {
  const targetDate = dateValue(target.updatedAt);
  const sourceDate = dateValue(source.updatedAt);
  const preferred = sourceDate > targetDate ? source : target;
  const other = preferred === source ? target : source;
  const appendNotes = [target.notes, source.notes]
    .filter(Boolean)
    .filter((note, index, list) => list.indexOf(note) === index)
    .join("\n");

  target.name = preferred.name || other.name || target.name;
  target.qrCode = normalizeCode(preferred.qrCode || other.qrCode || target.qrCode);
  target.quantity = numberValue(target.quantity) + numberValue(source.quantity);
  target.minStock = Math.max(numberValue(target.minStock), numberValue(source.minStock));
  target.targetStock = Math.max(numberValue(target.targetStock), numberValue(source.targetStock));
  ["sku", "unit", "category", "expiryDate", "location", "supplier", "orderUrl", "photo"].forEach((field) => {
    target[field] = preferred[field] || other[field] || target[field] || "";
  });
  target.notes = appendNotes;
  target.batches = [
    ...(Array.isArray(target.batches) ? target.batches : []),
    ...(Array.isArray(source.batches) ? source.batches : [])
  ].map(normalizeBatch).filter(Boolean);
  target.updatedAt = new Date(Math.max(targetDate, sourceDate, Date.now())).toISOString();
}

function updateMergedProductRefs(idMap) {
  [restocks, stockIns, orders, activities].forEach((list) => {
    list.forEach((entry) => {
      if (entry.productId && idMap[entry.productId]) entry.productId = idMap[entry.productId];
      if (entry.qrCode) entry.qrCode = normalizeCode(entry.qrCode);
    });
  });

  const seenOrders = new Set();
  orders = orders.filter((order) => {
    const key = order.productId || codeKey(order.qrCode);
    if (!key || seenOrders.has(key)) return false;
    seenOrders.add(key);
    return true;
  });
}

function dedupeProducts(options = {}) {
  const idMap = {};
  const seen = new Map();
  const merged = [];
  let changed = false;

  products.map(normalizeProduct).forEach((product) => {
    const key = codeKey(product.qrCode);
    if (!key) {
      merged.push(product);
      return;
    }
    const existing = seen.get(key);
    if (!existing) {
      seen.set(key, product);
      merged.push(product);
      return;
    }
    idMap[product.id] = existing.id;
    mergeProductInto(existing, product);
    changed = true;
  });

  products = merged;
  if (changed) updateMergedProductRefs(idMap);
  if (changed && options.persist !== false) persistState();
  return changed;
}

function orderRecord(product) {
  return orders.find((order) => order.productId === product.id || (order.qrCode && codeKey(order.qrCode) === codeKey(product.qrCode)));
}

function nearestExpiryFromBatches(product) {
  const dates = (product.batches || [])
    .filter((batch) => Number(batch.quantity) > 0 && batch.expiryDate)
    .map((batch) => batch.expiryDate)
    .sort();
  return dates[0] || "";
}

function syncProductExpiryFromBatches(product) {
  const nearest = nearestExpiryFromBatches(product);
  if (nearest) product.expiryDate = nearest;
}

function addProductBatch(product, quantity, batchCode, expiryDate, note) {
  if (!batchCode && !expiryDate) return;
  product.batches = Array.isArray(product.batches) ? product.batches : [];
  product.batches.push(normalizeBatch({
    quantity,
    batchCode,
    expiryDate,
    note,
    createdAt: new Date().toISOString()
  }));
  syncProductExpiryFromBatches(product);
}

function deductProductBatches(product, quantity) {
  if (!Array.isArray(product.batches) || quantity <= 0) return;
  let remaining = quantity;
  product.batches
    .sort((a, b) => (a.expiryDate || "9999-12-31").localeCompare(b.expiryDate || "9999-12-31"))
    .forEach((batch) => {
      if (remaining <= 0) return;
      const taken = Math.min(Number(batch.quantity || 0), remaining);
      batch.quantity = Math.max(0, Number(batch.quantity || 0) - taken);
      remaining -= taken;
    });
  product.batches = product.batches.filter((batch) => Number(batch.quantity) > 0);
  syncProductExpiryFromBatches(product);
}

function sortProducts(items) {
  const sort = els.sortSelect?.value || "low";
  return items.slice().sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "expiry") return (daysUntilExpiry(a) ?? 99999) - (daysUntilExpiry(b) ?? 99999);
    if (sort === "updated") return dateValue(b.updatedAt) - dateValue(a.updatedAt);
    if (sort === "quantity") return Number(b.quantity) - Number(a.quantity) || a.name.localeCompare(b.name);
    return Number(productStatus(b)) - Number(productStatus(a)) || suggestedOrderQuantity(b) - suggestedOrderQuantity(a) || a.name.localeCompare(b.name);
  });
}

function render() {
  const availableCategories = new Set(["all", ...products.map((product) => categoryKey(product.category))]);
  if (!availableCategories.has(activeCategory)) activeCategory = "all";
  const query = (els.inventorySearchInput.value || els.searchInput.value).trim().toLowerCase();
  const shown = products
    .filter((product) => {
      if (activeFilter === "low" && !productStatus(product)) return false;
      if (activeFilter === "ok" && productStatus(product)) return false;
      if (activeCategory !== "all" && categoryKey(product.category) !== activeCategory) return false;
      if (!query) return true;
      return [
        product.name,
        product.qrCode,
        product.sku,
        product.category,
        product.expiryDate,
        product.location,
        product.supplier
      ].some((value) => String(value || "").toLowerCase().includes(query));
    });
  const sortedShown = sortProducts(shown);

  const lowProducts = products.filter(productStatus);
  if (els.productCount) els.productCount.textContent = products.length;

  updateUndoButton();
  renderHomeDashboard(lowProducts);
  renderBackupPanel();
  renderActivityList();
  renderAlerts(lowProducts);
  renderCategoryChips();
  renderProducts(sortedShown);
  renderOrderList(lowProducts);
  renderExpiryList();
  renderScanActions();
  renderBatchList();
  renderProductActivityList();
  renderRestockSelection();
  renderRestockList();
  renderStockInSelection();
  renderStockInList();
  updateFlowFocusClasses();
}

function finishActionOnHome(message = "Saved. Ready for next scan") {
  clearForm("", { focus: false });
  resetScannerReadiness(message);
  setActiveView("home");
}

function updateFlowFocusClasses() {
  const stockInFocused = activeView === "stockin" && Boolean(selectedStockInProductId);
  const restockFocused = activeView === "restock" && Boolean(selectedRestockProductId);
  els.shell.classList.toggle("stockin-focused", stockInFocused);
  els.shell.classList.toggle("restock-focused", restockFocused);
  els.workspace.classList.toggle("stockin-focused", stockInFocused);
  els.workspace.classList.toggle("restock-focused", restockFocused);
}

function resetStockInFlow() {
  selectedStockInProductId = "";
  els.stockInCodeInput.value = "";
  els.stockInQtyInput.value = 1;
  els.stockInNoteInput.value = "";
  els.stockInBatchInput.value = "";
  els.stockInExpiryInput.value = "";
  els.stockInMessage.className = "restock-message";
  els.stockInMessage.textContent = "Waiting for delivery scan";
  els.stockInProduct.innerHTML = "";
}

function resetRestockFlow() {
  selectedRestockProductId = "";
  els.restockQrInput.value = "";
  els.restockQtyInput.value = 1;
  els.restockNoteInput.value = "";
  els.restockMessage.className = "restock-message";
  els.restockMessage.textContent = "Waiting for shelf scan";
  els.restockProduct.innerHTML = "";
}

function backToMainMenu() {
  resetStockInFlow();
  resetRestockFlow();
  resetScannerReadiness("Ready");
  setActiveView("home");
}

function setSearch(value) {
  els.searchInput.value = value;
  els.inventorySearchInput.value = value;
  render();
}

function registerAppShell() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      els.scannerState.textContent = "Offline mode unavailable";
    });
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    els.installButton.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    els.installButton.hidden = true;
    els.scannerState.textContent = "Installed";
  });

  window.addEventListener("online", () => {
    els.scannerState.textContent = "Online";
  });

  window.addEventListener("offline", () => {
    els.scannerState.textContent = "Offline";
  });
}

async function installApp() {
  if (!deferredInstallPrompt) {
    els.scannerState.textContent = "Use browser menu to install";
    return;
  }

  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  els.installButton.hidden = true;
  els.scannerState.textContent = choice.outcome === "accepted" ? "Installing" : "Install cancelled";
}

function renderHomeDashboard(lowProducts) {
  const expiring = expiringProducts();
  if (els.homeProductsCount) els.homeProductsCount.textContent = products.length;
  if (els.homeLowCount) els.homeLowCount.textContent = lowProducts.length;
  if (els.homeRestockCount) els.homeRestockCount.textContent = pendingRestocks().length;
  if (els.homeExpiryCount) els.homeExpiryCount.textContent = expiring.length;

  if (!els.backupReminder) return;
  const age = backupAgeDays();
  els.backupReminder.hidden = !backupDue();
  els.backupReminderText.textContent = age === null
    ? "No backup has been exported yet."
    : `Last backup was ${age} day${age === 1 ? "" : "s"} ago.`;
}

function renderBackupPanel() {
  const age = backupAgeDays();
  const lastBackup = localStorage.getItem(BACKUP_KEY);
  if (els.backupProductCount) els.backupProductCount.textContent = products.length;
  if (els.backupActivityCount) els.backupActivityCount.textContent = activities.length;
  if (els.backupLastDate) {
    els.backupLastDate.textContent = lastBackup ? formatTimestamp(lastBackup) : "Never";
  }
  if (els.backupStatusText) {
    els.backupStatusText.textContent = age === null
      ? "No backup has been exported yet."
      : `Last backup was ${age} day${age === 1 ? "" : "s"} ago.`;
  }
}

function renderActivityItems(container, items, emptyText) {
  if (!container) return;
  container.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty compact";
    empty.textContent = emptyText;
    container.append(empty);
    return;
  }

  items.slice(0, 8).forEach((activity) => {
    const row = document.createElement("article");
    row.className = "activity-item";
    row.innerHTML = `
      <div>
        <strong>${escapeHtml(activity.message || activity.name || "Activity")}</strong>
        <span>${formatTimestamp(activity.createdAt)}</span>
      </div>
      <div class="activity-type">${escapeHtml(activity.type)}</div>
    `;
    container.append(row);
  });
}

function renderActivityList() {
  renderActivityItems(els.activityList, activities, "No activity yet");
}

function renderProductActivityList() {
  const id = els.productId.value;
  const items = id ? activities.filter((activity) => activity.productId === id) : [];
  renderActivityItems(els.productActivityList, items, "No product activity");
}

function renderBatchList() {
  if (!els.batchList) return;
  els.batchList.innerHTML = "";
  const product = products.find((item) => item.id === els.productId.value);
  const batches = (product?.batches || [])
    .filter((batch) => Number(batch.quantity) > 0)
    .sort((a, b) => (a.expiryDate || "9999-12-31").localeCompare(b.expiryDate || "9999-12-31"));

  if (!batches.length) {
    const empty = document.createElement("div");
    empty.className = "empty compact";
    empty.textContent = "No batches recorded";
    els.batchList.append(empty);
    return;
  }

  batches.slice(0, 8).forEach((batch) => {
    const row = document.createElement("article");
    row.className = "batch-item";
    const expiry = batch.expiryDate ? `exp ${batch.expiryDate}` : "no expiry";
    const batchCode = batch.batchCode ? ` | ${batch.batchCode}` : "";
    row.innerHTML = `
      <div>
        <strong>${batch.quantity} ${escapeHtml(product.unit || "units")}</strong>
        <span>${escapeHtml(expiry + batchCode)}</span>
      </div>
    `;
    els.batchList.append(row);
  });
}

function renderCategoryChips() {
  els.categoryChips.innerHTML = "";
  const categories = [...new Set(products.map((product) => product.category.trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
  const hasUncategorized = products.some((product) => !product.category.trim());
  const options = [
    { key: "all", label: "All" },
    ...(hasUncategorized ? [{ key: "uncategorized", label: "Uncategorized" }] : []),
    ...categories.map((category) => ({ key: categoryKey(category), label: category }))
  ];

  if (!options.some((option) => option.key === activeCategory)) activeCategory = "all";

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-chip${option.key === activeCategory ? " active" : ""}`;
    button.textContent = option.label;
    button.addEventListener("click", () => {
      activeCategory = option.key;
      render();
    });
    els.categoryChips.append(button);
  });
}

function renderExpiryList() {
  els.expiryList.innerHTML = "";
  const expiring = expiringProducts();
  if (!expiring.length) {
    const empty = document.createElement("div");
    empty.className = "empty compact";
    empty.textContent = "No expiring products";
    els.expiryList.append(empty);
    return;
  }

  expiring.slice(0, 6).forEach((product) => {
    const days = daysUntilExpiry(product);
    const expired = days < 0;
    const card = document.createElement("article");
    card.className = "expiry-item";
    const unit = product.unit || "units";
    card.innerHTML = `
      <div>
        <strong>${escapeHtml(product.name)}</strong>
        <span>${escapeHtml(product.qrCode)} | ${product.quantity} ${escapeHtml(unit)}</span>
      </div>
      <div class="stock-pill ${expired ? "low" : ""}">${expired ? "Expired" : `${days} day${days === 1 ? "" : "s"}`}</div>
    `;
    card.addEventListener("click", () => {
      setActiveView("product");
      editProduct(product.id, { focus: false });
    });
    els.expiryList.append(card);
  });
}

function renderScanActions() {
  const product = products.find((item) => item.id === selectedScanProductId);
  if (!product || activeView !== "product") {
    els.scanActionPanel.hidden = true;
    return;
  }

  const unit = product.unit || "units";
  const days = daysUntilExpiry(product);
  const expiryText = days === null
    ? ""
    : days < 0
      ? " | expired"
      : ` | expires in ${days} day${days === 1 ? "" : "s"}`;
  els.scanActionPanel.hidden = false;
  els.scanActionPanel.classList.toggle("warn", productStatus(product) || expiryStatus(product) === "expired");
  els.scanActionTitle.textContent = product.name;
  els.scanActionMeta.textContent = `${product.quantity} ${unit} in stock${expiryText}`;
  els.quickOrderButton.disabled = !product.orderUrl && !productStatus(product);
}

function renderAlerts(lowProducts) {
  els.alertList.innerHTML = "";
  if (!lowProducts.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No reorder items";
    els.alertList.append(empty);
    return;
  }

  lowProducts.slice(0, 5).forEach((product) => {
    const item = document.createElement("div");
    item.className = "alert-item";
    const unit = product.unit ? ` ${product.unit}` : "";
    item.innerHTML = `<strong>${escapeHtml(product.name)}</strong><span>${product.quantity}${unit} left, reorder below ${product.minStock}${unit}</span>`;
    if (product.orderUrl) {
      const link = document.createElement("a");
      link.href = product.orderUrl;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "Order";
      item.append(document.createElement("br"), link);
    }
    els.alertList.append(item);
  });
}

function renderOrderList(lowProducts) {
  els.orderList.innerHTML = "";
  if (els.orderedList) els.orderedList.innerHTML = "";
  const notOrdered = lowProducts.filter((product) => !orderRecord(product));
  const alreadyOrdered = lowProducts.filter((product) => orderRecord(product));

  if (!notOrdered.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = lowProducts.length ? "All low-stock products are marked ordered" : "No products need ordering";
    els.orderList.append(empty);
  } else {
    notOrdered
      .slice()
      .sort((a, b) => suggestedOrderQuantity(b) - suggestedOrderQuantity(a) || a.name.localeCompare(b.name))
      .forEach((product) => renderOrderCard(els.orderList, product, false));
  }

  if (!els.orderedList) return;
  if (!alreadyOrdered.length) {
    const empty = document.createElement("div");
    empty.className = "empty compact";
    empty.textContent = "No ordered items";
    els.orderedList.append(empty);
    return;
  }

  alreadyOrdered
    .slice()
    .sort((a, b) => dateValue(orderRecord(b)?.orderedAt) - dateValue(orderRecord(a)?.orderedAt))
    .forEach((product) => renderOrderCard(els.orderedList, product, true));
}

function renderOrderCard(container, product, ordered) {
  const record = orderRecord(product);
  const card = document.createElement("article");
  card.className = `restock-card order-card${ordered ? " ordered" : ""}`;
  const unit = product.unit || "units";
  const supplier = product.supplier ? ` | ${product.supplier}` : "";
  card.innerHTML = `
    <img alt="" src="${product.photo || placeholderImage(product.name)}">
    <div>
      <h3>${escapeHtml(product.name)}</h3>
      <p>${escapeHtml(product.qrCode)}${escapeHtml(supplier)} | reorder below ${product.minStock} ${escapeHtml(unit)}</p>
    </div>
    <div class="stock-pill low">Have ${product.quantity} ${escapeHtml(unit)}</div>
    <div class="stock-pill">Order ${suggestedOrderQuantity(product)} ${escapeHtml(unit)}</div>
  `;

  const expected = document.createElement("input");
  expected.type = "date";
  expected.value = record?.expectedDate || "";
  expected.setAttribute("aria-label", `Expected delivery for ${product.name}`);
  expected.addEventListener("change", () => setOrderExpected(product.id, expected.value));

  const orderButton = document.createElement("button");
  orderButton.type = "button";
  orderButton.textContent = ordered ? "Clear ordered" : "Mark ordered";
  orderButton.addEventListener("click", () => {
    if (ordered) {
      clearOrderRecord(product.id);
    } else {
      markProductOrdered(product.id, expected.value);
    }
  });

  card.append(expected, orderButton);
  if (product.orderUrl) {
    const link = document.createElement("a");
    link.href = product.orderUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.className = "button";
    link.textContent = "Order link";
    card.append(link);
  }
  container.append(card);
}

function markProductOrdered(productId, expectedDate = "") {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  captureUndo("order mark");
  const existing = orderRecord(product);
  const record = normalizeOrder({
    id: existing?.id || makeId(),
    productId: product.id,
    qrCode: product.qrCode,
    name: product.name,
    expectedDate,
    orderedAt: existing?.orderedAt || new Date().toISOString()
  });
  orders = orders.filter((order) => order.id !== record.id && order.productId !== product.id);
  orders.unshift(record);
  addActivity("order", product, `${product.name} marked ordered`);
  saveOrders();
  render();
}

function setOrderExpected(productId, expectedDate) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const existing = orderRecord(product);
  if (!existing) return;
  existing.expectedDate = expectedDate;
  saveOrders();
  render();
}

function clearOrderRecord(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  captureUndo("clear order");
  orders = orders.filter((order) => order.productId !== product.id);
  addActivity("order", product, `${product.name} order cleared`);
  saveOrders();
  render();
}

function clearAllOrders() {
  if (!orders.length) {
    els.scannerState.textContent = "No ordered items to clear";
    return;
  }
  captureUndo("clear orders");
  const count = orders.length;
  orders = [];
  addActivity("order", null, `${count} ordered item${count === 1 ? "" : "s"} cleared`);
  saveOrders();
  els.scannerState.textContent = `${count} ordered item${count === 1 ? "" : "s"} cleared`;
  render();
}

function renderProducts(shown) {
  els.productList.innerHTML = "";
  if (!shown.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = products.length ? "No matching products" : "No products yet";
    els.productList.append(empty);
    return;
  }

  shown.forEach((product) => {
    const row = els.rowTemplate.content.firstElementChild.cloneNode(true);
    const photoButton = row.querySelector(".product-photo-button");
    const photo = row.querySelector(".product-photo");
    const title = row.querySelector("h3");
    const meta = row.querySelector("p");
    const stock = row.querySelector(".stock-pill");

    photo.src = product.photo || placeholderImage(product.name);
    title.textContent = product.name;
    meta.textContent = [product.sku, product.category, product.expiryDate ? `exp ${product.expiryDate}` : "", product.location, product.supplier, product.qrCode]
      .filter(Boolean)
      .join(" | ");
    stock.textContent = `${product.quantity} ${product.unit || "units"}`;
    stock.classList.toggle("low", productStatus(product));
    row.classList.toggle("selected", els.productId.value === product.id);
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", `Edit ${product.name}`);
    photoButton.setAttribute("aria-label", `View photo of ${product.name}`);

    photoButton.addEventListener("click", (event) => {
      event.stopPropagation();
      openPhotoViewer(product.photo || placeholderImage(product.name), product.name, `${product.quantity} ${product.unit || "units"}`);
    });
    row.addEventListener("click", () => editProduct(product.id));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        editProduct(product.id);
      }
    });
    row.querySelector(".minus").addEventListener("click", (event) => {
      event.stopPropagation();
      changeQuantity(product.id, -1);
    });
    row.querySelector(".plus").addEventListener("click", (event) => {
      event.stopPropagation();
      changeQuantity(product.id, 1);
    });
    row.querySelector(".edit").addEventListener("click", (event) => {
      event.stopPropagation();
      editProduct(product.id);
    });
    els.productList.append(row);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function placeholderImage(name) {
  const initials = String(name || "P")
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="#dfe8ed"/><text x="50%" y="54%" text-anchor="middle" font-family="Arial" font-size="42" font-weight="700" fill="#43505b">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function openPhotoViewer(src, title = "Product photo", meta = "") {
  const imageSrc = src || placeholderImage(title);
  els.photoViewerImage.src = imageSrc;
  els.photoViewerImage.alt = title;
  els.photoViewerTitle.textContent = title || "Product photo";
  els.photoViewerMeta.textContent = meta;
  els.photoViewer.hidden = false;
  document.body.classList.add("photo-open");
}

function closePhotoViewer() {
  els.photoViewer.hidden = true;
  els.photoViewerImage.src = "";
  document.body.classList.remove("photo-open");
}

function changeQuantity(id, amount) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  captureUndo(amount > 0 ? "add one" : "remove one");
  const wasLow = productStatus(product);
  product.quantity = Math.max(0, Number(product.quantity) + amount);
  if (amount < 0) deductProductBatches(product, Math.abs(amount));
  product.updatedAt = new Date().toISOString();
  addActivity("stock", product, `${amount > 0 ? "Added" : "Removed"} 1 ${product.unit || "unit"} for ${product.name}`);
  saveProducts();
  render();
  if (!wasLow && productStatus(product)) notifyLowStock(product);
}

function setActiveView(view) {
  const nextView = ["home", "inventory", "product", "restock", "stockin", "orders", "backup"].includes(view) ? view : "home";
  const previousView = activeView;
  activeView = nextView;
  if (previousView !== activeView) {
    if (activeView !== "stockin") resetStockInFlow();
    if (activeView !== "restock") resetRestockFlow();
    if (activeView === "stockin" && previousView !== "stockin") resetStockInFlow();
    if (activeView === "restock" && previousView !== "restock") resetRestockFlow();
  }
  if (!viewHasScanner(activeView) && scannerStream) stopScanner();
  resetScannerReadiness();
  els.rail.hidden = !viewHasScanner(activeView);
  els.shell.classList.toggle("home-mode", activeView === "home");
  els.shell.classList.toggle("inventory-mode", activeView === "inventory");
  els.shell.classList.toggle("product-mode", activeView === "product");
  els.shell.classList.toggle("restock-mode", activeView === "restock");
  els.shell.classList.toggle("stockin-mode", activeView === "stockin");
  els.shell.classList.toggle("orders-mode", activeView === "orders");
  els.shell.classList.toggle("backup-mode", activeView === "backup");
  els.workspace.classList.toggle("home-mode", activeView === "home");
  els.workspace.classList.toggle("inventory-mode", activeView === "inventory");
  els.workspace.classList.toggle("product-mode", activeView === "product");
  els.workspace.classList.toggle("restock-mode", activeView === "restock");
  els.workspace.classList.toggle("stockin-mode", activeView === "stockin");
  els.workspace.classList.toggle("orders-mode", activeView === "orders");
  els.workspace.classList.toggle("backup-mode", activeView === "backup");
  els.viewTabs.forEach((button) => button.classList.toggle("active", button.dataset.view === activeView));
  if (location.hash.replace("#", "") !== activeView) {
    history.replaceState(null, "", `#${activeView}`);
  }
  window.scrollTo({ top: 0, left: 0 });
  els.workspace.scrollTo({ top: 0, left: 0 });
  render();
}

function editProduct(id, options = {}) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  if (activeView !== "product") setActiveView("product");
  els.productId.value = product.id;
  els.nameInput.value = product.name || "";
  els.qrInput.value = product.qrCode || "";
  els.quantityInput.value = product.quantity ?? 0;
  els.minStockInput.value = product.minStock ?? 0;
  els.targetStockInput.value = product.targetStock ?? product.minStock ?? 0;
  els.skuInput.value = product.sku || "";
  els.unitInput.value = product.unit || "";
  els.categoryInput.value = product.category || "";
  syncCategoryChoices();
  els.expiryDateInput.value = product.expiryDate || "";
  els.locationInput.value = product.location || "";
  els.supplierInput.value = product.supplier || "";
  els.orderUrlInput.value = product.orderUrl || "";
  els.notesInput.value = product.notes || "";
  currentPhoto = product.photo || "";
  selectedScanProductId = product.id;
  els.photoPreview.src = currentPhoto;
  els.deleteButton.disabled = false;
  els.scannerState.textContent = `Editing ${product.name}`;
  if (options.render !== false) render();
  if (options.focus === true) els.nameInput.focus();
}

function clearForm(qrCode = "", options = {}) {
  resetScannerReadiness();
  els.productForm.reset();
  els.productId.value = "";
  els.qrInput.value = qrCode;
  els.quantityInput.value = 0;
  els.minStockInput.value = 0;
  els.targetStockInput.value = 0;
  syncCategoryChoices();
  els.expiryDateInput.value = "";
  currentPhoto = "";
  selectedScanProductId = "";
  els.photoPreview.src = "";
  els.deleteButton.disabled = true;
  if (options.focus === true) els.nameInput.focus();
}

function startNewProductFromCode(qrCode) {
  const code = normalizeCode(qrCode);
  if (!code) return;
  if (activeView !== "product") setActiveView("product");
  clearForm(code, { focus: false });
  els.scannerState.textContent = `New product code added: ${code}`;
}

function upsertProduct(event) {
  event.preventDefault();
  const enteredId = els.productId.value;
  const qrCode = normalizeCode(els.qrInput.value);
  if (!qrCode) {
    els.scannerState.textContent = "Barcode is required";
    return;
  }
  const current = enteredId ? products.find((item) => item.id === enteredId) : null;
  const barcodeOwner = findProductByCode(qrCode, enteredId);
  if (current && barcodeOwner && barcodeOwner.id !== current.id) {
    els.scannerState.textContent = `This barcode is already saved as ${barcodeOwner.name}`;
    editProduct(barcodeOwner.id, { focus: false });
    return;
  }
  const existing = current || barcodeOwner;
  const id = existing?.id || makeId();

  const product = {
    id,
    name: els.nameInput.value.trim(),
    qrCode,
    quantity: numberValue(els.quantityInput.value),
    minStock: numberValue(els.minStockInput.value),
    targetStock: numberValue(els.targetStockInput.value),
    sku: els.skuInput.value.trim(),
    unit: els.unitInput.value.trim(),
    category: els.categoryInput.value.trim(),
    expiryDate: els.expiryDateInput.value,
    location: els.locationInput.value.trim(),
    supplier: els.supplierInput.value.trim(),
    orderUrl: els.orderUrlInput.value.trim(),
    notes: els.notesInput.value.trim(),
    photo: currentPhoto,
    batches: existing?.batches || [],
    updatedAt: new Date().toISOString()
  };

  captureUndo(existing ? "product edit" : "product add");
  if (existing) {
    Object.assign(existing, product);
    addActivity("edit", existing, `${existing.name} updated`);
  } else {
    products.push(product);
    addActivity("product", product, `${product.name} added`);
  }

  dedupeProducts({ persist: false });
  saveProducts();
  if (productStatus(product)) notifyLowStock(product);
  finishActionOnHome(`${product.name} saved. Ready for next scan`);
}

function deleteProduct() {
  const id = els.productId.value;
  if (!id) return;
  const product = products.find((item) => item.id === id);
  captureUndo("delete product");
  products = products.filter((product) => product.id !== id);
  orders = orders.filter((order) => order.productId !== id);
  if (product) addActivity("delete", product, `${product.name} deleted`);
  saveProducts();
  finishActionOnHome("Deleted. Ready for next scan");
}

function handleQr(value) {
  const qrCode = normalizeCode(value);
  if (!qrCode) return;

  if (codeKey(qrCode) === codeKey(lastScan)) return;
  lastScan = qrCode;
  emptyScanFrames = 0;

  const product = findProductByCode(qrCode);
  if (activeView === "restock") {
    selectRestockProduct(qrCode);
    return;
  }
  if (activeView === "stockin") {
    selectStockInProduct(qrCode);
    return;
  }

  if (product) {
    if (activeView !== "product") setActiveView("product");
    editProduct(product.id, { focus: false });
    els.scannerState.textContent = `${product.name}: ${product.quantity} ${product.unit || "units"}`;
  } else {
    startNewProductFromCode(qrCode);
  }
}

function codeInsideScanGuide(code) {
  if (!code.boundingBox) return true;
  const videoWidth = els.scannerVideo.videoWidth;
  const videoHeight = els.scannerVideo.videoHeight;
  if (!videoWidth || !videoHeight) return true;

  const frame = els.videoFrame.getBoundingClientRect();
  const guide = els.scanGuide.getBoundingClientRect();
  const videoRatio = videoWidth / videoHeight;
  const frameRatio = frame.width / frame.height;

  let renderedWidth = frame.width;
  let renderedHeight = frame.height;
  let offsetX = 0;
  let offsetY = 0;

  if (videoRatio > frameRatio) {
    renderedHeight = frame.height;
    renderedWidth = frame.height * videoRatio;
    offsetX = (frame.width - renderedWidth) / 2;
  } else {
    renderedWidth = frame.width;
    renderedHeight = frame.width / videoRatio;
    offsetY = (frame.height - renderedHeight) / 2;
  }

  const scaleX = renderedWidth / videoWidth;
  const scaleY = renderedHeight / videoHeight;
  const boxCenterX = frame.left + offsetX + (code.boundingBox.x + code.boundingBox.width / 2) * scaleX;
  const boxCenterY = frame.top + offsetY + (code.boundingBox.y + code.boundingBox.height / 2) * scaleY;

  return (
    boxCenterX >= guide.left &&
    boxCenterX <= guide.right &&
    boxCenterY >= guide.top &&
    boxCenterY <= guide.bottom
  );
}

function selectStockInProduct(code) {
  const qrCode = normalizeCode(code);
  const product = findProductByCode(qrCode);
  if (!product) {
    selectedStockInProductId = "";
    renderStockInSelection();
    startNewProductFromCode(qrCode);
    return;
  }

  selectedStockInProductId = product.id;
  els.stockInCodeInput.value = product.qrCode;
  els.stockInMessage.className = "restock-message";
  els.stockInMessage.textContent = `${product.name} selected`;
  if (scannerStream) stopScanner();
  renderStockInSelection();
  validateStockInQuantity();
  updateFlowFocusClasses();
  window.scrollTo({ top: 0, left: 0 });
  els.workspace.scrollTo({ top: 0, left: 0 });
}

function renderStockInSelection() {
  els.stockInProduct.innerHTML = "";
  const product = products.find((item) => item.id === selectedStockInProductId);
  if (!product) return;

  const card = document.createElement("article");
  card.className = "restock-card";
  const unit = product.unit || "units";
  card.innerHTML = `
    <img alt="" src="${product.photo || placeholderImage(product.name)}">
    <div>
      <h3>${escapeHtml(product.name)}</h3>
      <p>${escapeHtml([product.sku, product.location, product.supplier].filter(Boolean).join(" | ") || product.qrCode)}</p>
    </div>
    <div class="stock-pill ${productStatus(product) ? "low" : ""}">Current: ${product.quantity} ${escapeHtml(unit)}</div>
  `;
  els.stockInProduct.append(card);
}

function validateStockInQuantity() {
  const product = products.find((item) => item.id === selectedStockInProductId);
  if (!product) return false;
  const received = Number(els.stockInQtyInput.value || 0);
  const unit = product.unit || "units";

  if (!Number.isFinite(received) || received < 1) {
    els.stockInMessage.className = "restock-message warn";
    els.stockInMessage.textContent = "Enter at least 1 item received";
    return false;
  }

  els.stockInMessage.className = "restock-message ok";
  els.stockInMessage.textContent = `${received} ${unit} will be added to inventory`;
  return true;
}

function addStockInItem() {
  const product = products.find((item) => item.id === selectedStockInProductId);
  if (!product) {
    els.stockInMessage.className = "restock-message warn";
    els.stockInMessage.textContent = "Scan an existing product before adding stock";
    return;
  }

  if (!validateStockInQuantity()) return;

  captureUndo("stock in");
  const received = Number(els.stockInQtyInput.value || 0);
  const before = Number(product.quantity || 0);
  const batchCode = els.stockInBatchInput.value.trim();
  const expiryDate = els.stockInExpiryInput.value;
  product.quantity = before + received;
  product.updatedAt = new Date().toISOString();
  addProductBatch(product, received, batchCode, expiryDate, els.stockInNoteInput.value.trim());
  stockIns.unshift({
    id: makeId(),
    productId: product.id,
    name: product.name,
    qrCode: product.qrCode,
    quantity: received,
    before,
    after: product.quantity,
    unit: product.unit,
    note: els.stockInNoteInput.value.trim(),
    batchCode,
    expiryDate,
    createdAt: new Date().toISOString()
  });
  addActivity("stock in", product, `${received} ${product.unit || "units"} added to ${product.name}`);
  saveProducts();
  saveStockIns();
  const message = `${received} ${product.unit || "units"} added to ${product.name}. Ready for next scan`;
  els.stockInNoteInput.value = "";
  els.stockInCodeInput.value = "";
  els.stockInQtyInput.value = 1;
  els.stockInBatchInput.value = "";
  els.stockInExpiryInput.value = "";
  els.stockInMessage.className = "restock-message ok";
  els.stockInMessage.textContent = `${received} ${product.unit || "units"} added. New inventory: ${product.quantity}`;
  selectedStockInProductId = "";
  els.scannerState.textContent = message;
  render();
}

function renderStockInList() {
  els.stockInList.innerHTML = "";
  if (!stockIns.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No stock-in records yet";
    els.stockInList.append(empty);
    return;
  }

  stockIns.slice(0, 50).forEach((entry) => {
    const product = products.find((item) => item.id === entry.productId);
    const card = document.createElement("article");
    card.className = "restock-card";
    const date = formatTimestamp(entry.createdAt);
    const note = entry.note ? ` | ${entry.note}` : "";
    const batch = entry.batchCode ? ` | batch ${entry.batchCode}` : "";
    const expiry = entry.expiryDate ? ` | exp ${entry.expiryDate}` : "";
    card.innerHTML = `
      <img alt="" src="${product?.photo || placeholderImage(entry.name)}">
      <div>
        <h3>${escapeHtml(entry.name)}</h3>
        <p>${escapeHtml(entry.qrCode)} | ${date}${escapeHtml(batch + expiry + note)}</p>
      </div>
      <div class="stock-pill">+${entry.quantity} ${escapeHtml(entry.unit || "units")}</div>
      <div class="stock-pill">${entry.before} -> ${entry.after}</div>
    `;
    els.stockInList.append(card);
  });
}

function clearStockInList() {
  captureUndo("clear stock history");
  stockIns = [];
  saveStockIns();
  renderStockInList();
}

async function copyOrderList() {
  const lowProducts = productsNeedingOrder();
  if (!lowProducts.length) {
    els.scannerState.textContent = "No products need ordering";
    return;
  }

  const lines = lowProducts.map((product) => {
    const unit = product.unit || "units";
    const supplier = product.supplier ? `, supplier: ${product.supplier}` : "";
    return `${product.name}: order ${suggestedOrderQuantity(product)} ${unit} (have ${product.quantity}, reorder below ${product.minStock}${supplier})`;
  });
  const text = lines.join("\n");

  try {
    await navigator.clipboard.writeText(text);
    els.scannerState.textContent = "Order list copied";
  } catch {
    els.scannerState.textContent = text;
  }
}

function productsNeedingOrder() {
  return products
    .filter((product) => productStatus(product) && !orderRecord(product))
    .sort((a, b) => suggestedOrderQuantity(b) - suggestedOrderQuantity(a) || a.name.localeCompare(b.name));
}

function exportOrderPdf() {
  const rows = productsNeedingOrder().map((product) => ({
    barcode: product.qrCode || "",
    name: product.name || "Unnamed product",
    remaining: `${product.quantity} ${product.unit || "units"}`
  }));

  if (!rows.length) {
    els.scannerState.textContent = "No products need ordering";
    return;
  }

  const blob = createOrderPdf(rows);
  downloadBlob(blob, `stockflow-order-list-${new Date().toISOString().slice(0, 10)}.pdf`);
  els.scannerState.textContent = "Order PDF exported";
}

function createOrderPdf(rows) {
  const pageWidth = 595;
  const pageHeight = 842;
  const margin = 34;
  const pages = [];
  let content = [];

  const drawText = (x, textY, text, size = 9, font = "F1") => {
    content.push(`BT /${font} ${size} Tf ${pdfNumber(x)} ${pdfNumber(textY)} Td (${pdfText(text)}) Tj ET`);
  };
  const drawLine = (x1, y1, x2, y2) => {
    content.push(`0 0 0 RG 0.6 w ${pdfNumber(x1)} ${pdfNumber(y1)} m ${pdfNumber(x2)} ${pdfNumber(y2)} l S`);
  };
  const drawRect = (x, rectY, width, height) => {
    content.push(`0 0 0 rg ${pdfNumber(x)} ${pdfNumber(rectY)} ${pdfNumber(width)} ${pdfNumber(height)} re f`);
  };
  const drawWhiteRect = (x, rectY, width, height) => {
    content.push(`1 1 1 rg ${pdfNumber(x)} ${pdfNumber(rectY)} ${pdfNumber(width)} ${pdfNumber(height)} re f 0 0 0 rg`);
  };
  const drawBarcode = (value, x, topY, width, height) => {
    const barcode = printableBarcode(value);
    const boxPaddingX = 28;
    const boxPaddingTop = 24;
    const boxPaddingBottom = 66;
    const boxY = topY - height - boxPaddingBottom;
    const boxHeight = height + boxPaddingTop + boxPaddingBottom;
    drawWhiteRect(x, boxY, width, boxHeight);

    if (!barcode) {
      drawText(x + boxPaddingX, topY - 72, "No barcode saved", 18, "F2");
      return;
    }

    const barX = x + boxPaddingX;
    const barWidth = width - boxPaddingX * 2;
    const bottomY = topY - height;
    const moduleWidth = barWidth / barcode.bits.length;
    let runStart = 0;
    let runColor = barcode.bits[0];

    for (let index = 1; index <= barcode.bits.length; index += 1) {
      if (barcode.bits[index] === runColor) continue;
      if (runColor === "1") {
        drawRect(barX + runStart * moduleWidth, bottomY, (index - runStart) * moduleWidth, height);
      }
      runStart = index;
      runColor = barcode.bits[index];
    }

    drawText(barX, bottomY - 30, fitPdfText(barcode.display, 40), 16, "F2");
    drawText(barX, bottomY - 50, barcode.type, 9);
  };
  const createPage = (row, index) => {
    content = [];
    drawText(margin, pageHeight - 44, "StockFlow Order List", 16, "F2");
    drawText(margin, pageHeight - 64, `Item ${index + 1} of ${rows.length} | ${new Date().toLocaleDateString()}`, 9);
    drawLine(margin, pageHeight - 78, pageWidth - margin, pageHeight - 78);
    drawText(margin, pageHeight - 124, fitPdfText(row.name, 54), 18, "F2");
    drawText(margin, pageHeight - 154, `Remaining: ${fitPdfText(row.remaining, 24)}`, 14, "F2");
    drawText(margin, pageHeight - 184, "Large barcode for phone-screen scanning", 10);
    drawBarcode(row.barcode, margin, pageHeight - 250, pageWidth - margin * 2, 165);
    drawText(margin, 74, "Tip: keep the phone brightness high and let the scanner see the whole barcode.", 9);
    pages.push(content.join("\n"));
  };

  rows.forEach(createPage);

  const objects = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "";
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";

  const pageIds = [];
  pages.forEach((pageContent) => {
    const contentId = objects.length;
    objects[contentId] = `<< /Length ${pageContent.length} >>\nstream\n${pageContent}\nendstream`;
    const pageId = objects.length;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`;
    pageIds.push(pageId);
  });

  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let i = 1; i < objects.length; i += 1) {
    offsets[i] = pdf.length;
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const startXref = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${startXref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function fitPdfText(value, maxLength) {
  const text = pdfPlainText(value);
  return text.length > maxLength ? `${text.slice(0, Math.max(0, maxLength - 3))}...` : text;
}

function pdfPlainText(value) {
  return String(value ?? "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function pdfText(value) {
  return pdfPlainText(value)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function downloadBlob(blob, filename) {
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  link.style.display = "none";
  document.body.append(link);
  link.click();
  setTimeout(() => {
    link.remove();
    URL.revokeObjectURL(url);
  }, 1500);
}

function pdfNumber(value) {
  const text = Number(value).toFixed(3).replace(/\.?0+$/, "");
  return text || "0";
}

function printableBarcode(value) {
  const raw = pdfPlainText(value).replace(/\s+/g, "");
  if (!raw) return null;

  const digits = raw.replace(/\D/g, "");
  if (digits.length === 13 && isValidBarcodeChecksum(digits)) {
    return { type: "EAN-13", display: digits, bits: encodeEan13(digits) };
  }
  if (digits.length === 12 && isValidBarcodeChecksum(digits)) {
    return { type: "UPC-A", display: digits, bits: encodeEan13(`0${digits}`) };
  }
  if (digits.length === 8 && isValidBarcodeChecksum(digits)) {
    return { type: "EAN-8", display: digits, bits: encodeEan8(digits) };
  }
  if (digits.length === 11) {
    const upc = `${digits}${barcodeCheckDigit(digits)}`;
    return { type: "UPC-A", display: upc, bits: encodeEan13(`0${upc}`) };
  }
  if (digits.length === 12) {
    const ean = `${digits}${barcodeCheckDigit(digits)}`;
    return { type: "EAN-13", display: ean, bits: encodeEan13(ean) };
  }
  if (digits.length === 7) {
    const ean = `${digits}${barcodeCheckDigit(digits)}`;
    return { type: "EAN-8", display: ean, bits: encodeEan8(ean) };
  }

  return encodeCode128Barcode(raw);
}

function barcodeCheckDigit(body) {
  const digits = String(body).split("").map(Number);
  let sum = 0;
  digits.slice().reverse().forEach((digit, index) => {
    sum += digit * (index % 2 === 0 ? 3 : 1);
  });
  return (10 - (sum % 10)) % 10;
}

function isValidBarcodeChecksum(value) {
  const body = value.slice(0, -1);
  return Number(value.slice(-1)) === barcodeCheckDigit(body);
}

function encodeEan13(value) {
  const leftOdd = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
  const leftEven = ["0100111", "0110011", "0011011", "0100001", "0011101", "0111001", "0000101", "0010001", "0001001", "0010111"];
  const right = ["1110010", "1100110", "1101100", "1000010", "1011100", "1001110", "1010000", "1000100", "1001000", "1110100"];
  const parity = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"][Number(value[0])];
  const digits = value.split("").map(Number);
  let bits = "101";
  for (let index = 1; index <= 6; index += 1) {
    bits += parity[index - 1] === "L" ? leftOdd[digits[index]] : leftEven[digits[index]];
  }
  bits += "01010";
  for (let index = 7; index <= 12; index += 1) {
    bits += right[digits[index]];
  }
  return `${bits}101`;
}

function encodeEan8(value) {
  const left = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
  const right = ["1110010", "1100110", "1101100", "1000010", "1011100", "1001110", "1010000", "1000100", "1001000", "1110100"];
  const digits = value.split("").map(Number);
  return `101${digits.slice(0, 4).map((digit) => left[digit]).join("")}01010${digits.slice(4).map((digit) => right[digit]).join("")}101`;
}

function encodeCode128Barcode(value) {
  const text = pdfPlainText(value).slice(0, 48);
  const canUseCodeC = /^\d{4,48}$/.test(text) && text.length % 2 === 0;
  const codes = canUseCodeC ? encodeCode128C(text) : encodeCode128B(text);
  const bits = codes.map((code) => code128PatternBits(CODE128_PATTERNS[code])).join("");
  return { type: canUseCodeC ? "Code 128 C" : "Code 128", display: text, bits };
}

function encodeCode128B(text) {
  const codes = [104];
  Array.from(text).forEach((char) => {
    const code = char.charCodeAt(0);
    codes.push(code >= 32 && code <= 126 ? code - 32 : 0);
  });
  codes.push(code128Checksum(codes), 106);
  return codes;
}

function encodeCode128C(text) {
  const codes = [105];
  for (let index = 0; index < text.length; index += 2) {
    codes.push(Number(text.slice(index, index + 2)));
  }
  codes.push(code128Checksum(codes), 106);
  return codes;
}

function code128Checksum(codes) {
  let sum = codes[0];
  for (let index = 1; index < codes.length; index += 1) {
    sum += codes[index] * index;
  }
  return sum % 103;
}

function code128PatternBits(pattern) {
  return pattern
    .split("")
    .map((width, index) => (index % 2 === 0 ? "1" : "0").repeat(Number(width)))
    .join("");
}

const CODE128_PATTERNS = [
  "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312", "132212", "221213",
  "221312", "231212", "112232", "122132", "122231", "113222", "123122", "123221", "223211", "221132",
  "221231", "213212", "223112", "312131", "311222", "321122", "321221", "312212", "322112", "322211",
  "212123", "212321", "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
  "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121", "313121", "211331",
  "231131", "213113", "213311", "213131", "311123", "311321", "331121", "312113", "312311", "332111",
  "314111", "221411", "431111", "111224", "111422", "121124", "121421", "141122", "141221", "112214",
  "112412", "122114", "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
  "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112", "421211", "212141",
  "214121", "412121", "111143", "111341", "131141", "114113", "114311", "411113", "411311", "113141",
  "114131", "311141", "411131", "211412", "211214", "211232", "2331112"
];

function selectRestockProduct(qrCode) {
  qrCode = normalizeCode(qrCode);
  const product = findProductByCode(qrCode);
  if (!product) {
    selectedRestockProductId = "";
    renderRestockSelection();
    startNewProductFromCode(qrCode);
    return;
  }

  selectedRestockProductId = product.id;
  els.restockQrInput.value = product.qrCode;
  els.restockMessage.className = "restock-message";
  els.restockMessage.textContent = `${product.name} selected`;
  if (scannerStream) stopScanner();
  renderRestockSelection();
  validateRestockQuantity();
  updateFlowFocusClasses();
  window.scrollTo({ top: 0, left: 0 });
  els.workspace.scrollTo({ top: 0, left: 0 });
}

function renderRestockSelection() {
  els.restockProduct.innerHTML = "";
  const product = products.find((item) => item.id === selectedRestockProductId);
  if (!product) return;

  const card = document.createElement("article");
  card.className = "restock-card";
  const unit = product.unit || "units";
  card.innerHTML = `
    <img alt="" src="${product.photo || placeholderImage(product.name)}">
    <div>
      <h3>${escapeHtml(product.name)}</h3>
      <p>${escapeHtml([product.sku, product.location, product.supplier].filter(Boolean).join(" | ") || product.qrCode)}</p>
    </div>
    <div class="stock-pill ${productStatus(product) ? "low" : ""}">${product.quantity} ${escapeHtml(unit)}</div>
  `;
  els.restockProduct.append(card);
}

function validateRestockQuantity() {
  const product = products.find((item) => item.id === selectedRestockProductId);
  if (!product) return false;
  const requested = Number(els.restockQtyInput.value || 0);
  const unit = product.unit || "units";

  if (!Number.isFinite(requested) || requested < 1) {
    els.restockMessage.className = "restock-message warn";
    els.restockMessage.textContent = "Enter at least 1 item to restock";
    return false;
  }

  if (requested > Number(product.quantity)) {
    els.restockMessage.className = "restock-message warn";
    els.restockMessage.textContent = `Not enough stock: ${product.quantity} ${unit} available, ${requested} requested`;
    return false;
  }

  els.restockMessage.className = "restock-message ok";
  els.restockMessage.textContent = `${requested} ${unit} can be moved to the shelf`;
  return true;
}

function addRestockItem() {
  const product = products.find((item) => item.id === selectedRestockProductId);
  if (!product) {
    els.restockMessage.className = "restock-message warn";
    els.restockMessage.textContent = "Scan a product before adding to the restock list";
    return;
  }

  if (!validateRestockQuantity()) return;

  captureUndo("restock list");
  const requested = Number(els.restockQtyInput.value || 0);
  restocks.unshift({
    id: makeId(),
    productId: product.id,
    name: product.name,
    qrCode: product.qrCode,
    quantity: requested,
    unit: product.unit,
    note: els.restockNoteInput.value.trim(),
    status: "pending",
    createdAt: new Date().toISOString(),
    collectedAt: ""
  });
  addActivity("restock", product, `${requested} ${product.unit || "units"} added to restock list for ${product.name}`);
  saveRestocks();
  const message = `${requested} ${product.unit || "units"} added to restock list. Ready for next scan`;
  els.restockNoteInput.value = "";
  els.restockQrInput.value = "";
  els.restockQtyInput.value = 1;
  els.restockMessage.className = "restock-message ok";
  els.restockMessage.textContent = `${requested} ${product.unit || "units"} added to the collection list`;
  selectedRestockProductId = "";
  els.scannerState.textContent = message;
  render();
}

function renderRestockList() {
  els.restockList.innerHTML = "";
  if (!restocks.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No shelf restocks yet";
    els.restockList.append(empty);
    return;
  }

  restocks
    .slice()
    .sort((a, b) => Number(a.status === "collected") - Number(b.status === "collected") || dateValue(b.createdAt || b.movedAt) - dateValue(a.createdAt || a.movedAt))
    .slice(0, 50)
    .forEach((entry) => {
    const product = products.find((item) => item.id === entry.productId);
    const card = document.createElement("article");
    const collected = entry.status === "collected";
    const missing = !product;
    card.className = `restock-card${collected ? " collected" : ""}${missing ? " missing" : ""}`;
    const date = formatTimestamp(entry.createdAt || entry.movedAt);
    const status = missing ? "Missing" : collected ? "Collected" : "Pending";
    const note = entry.note ? ` | ${entry.note}` : "";
    card.innerHTML = `
      <img alt="" src="${product?.photo || placeholderImage(entry.name)}">
      <div>
        <h3>${escapeHtml(entry.name)}</h3>
        <p>${escapeHtml(entry.qrCode)} | ${date}${escapeHtml(note)}${missing ? " | deleted from inventory" : ""}</p>
      </div>
      <div class="stock-pill ${collected ? "" : "low"}">${status}: ${entry.quantity} ${escapeHtml(entry.unit || "units")}</div>
      <button class="${missing ? "remove" : "collect"}" type="button" ${collected && !missing ? "disabled" : ""}>${missing ? "Remove" : collected ? "Done" : "Collected"}</button>
    `;
    const collectButton = card.querySelector(".collect");
    const removeButton = card.querySelector(".remove");
    if (removeButton) {
      removeButton.addEventListener("click", () => removeRestockItem(entry.id));
    } else if (!collected && collectButton) {
      collectButton.addEventListener("click", () => collectRestockItem(entry.id));
    }
    els.restockList.append(card);
  });
}

function removeRestockItem(id) {
  const entry = restocks.find((item) => item.id === id);
  if (!entry) return;
  captureUndo("remove restock");
  restocks = restocks.filter((item) => item.id !== id);
  addActivity("restock", entry, `${entry.name} removed from restock list`);
  saveRestocks();
  els.restockMessage.className = "restock-message ok";
  els.restockMessage.textContent = `${entry.name} removed from restock list`;
  render();
}

function collectRestockItem(id) {
  const entry = restocks.find((item) => item.id === id);
  if (!entry || entry.status === "collected") return;
  const product = products.find((item) => item.id === entry.productId) || findProductByCode(entry.qrCode);
  if (!product) {
    els.restockMessage.className = "restock-message warn";
    els.restockMessage.textContent = `${entry.name} is no longer in inventory`;
    return;
  }

  if (Number(entry.quantity) > Number(product.quantity)) {
    els.restockMessage.className = "restock-message warn";
    els.restockMessage.textContent = `Cannot collect ${entry.quantity} ${entry.unit || "units"}: only ${product.quantity} available in stock`;
    notifyLowStock(product);
    return;
  }

  captureUndo("collect restock");
  const wasLow = productStatus(product);
  product.quantity = Math.max(0, Number(product.quantity) - Number(entry.quantity));
  deductProductBatches(product, Number(entry.quantity));
  product.updatedAt = new Date().toISOString();
  entry.status = "collected";
  entry.collectedAt = new Date().toISOString();
  saveProducts();
  saveRestocks();
  const message = `${entry.quantity} ${entry.unit || "units"} collected for ${entry.name}. Ready for next scan`;
  addActivity("restock", product, `${entry.quantity} ${entry.unit || "units"} collected for ${entry.name}`);
  els.restockMessage.className = "restock-message ok";
  els.restockMessage.textContent = `${entry.quantity} ${entry.unit || "units"} collected for ${entry.name} and deducted from stock`;
  if (!wasLow && productStatus(product)) notifyLowStock(product);
  selectedRestockProductId = "";
  els.scannerState.textContent = message;
  render();
}

function clearRestockList() {
  if (!restocks.length) {
    els.restockMessage.className = "restock-message";
    els.restockMessage.textContent = "Restock list is already empty";
    return;
  }
  captureUndo("clear restock list");
  restocks = [];
  selectedRestockProductId = "";
  saveRestocks();
  els.restockMessage.className = "restock-message ok";
  els.restockMessage.textContent = "Restock list cleared. Tap Undo clear to restore it.";
  render();
}

async function toggleScanner() {
  if (scannerStream) {
    stopScanner();
    return;
  }

  try {
    if (!("BarcodeDetector" in window)) {
      await startZxingScanner();
      return;
    }

    const supportedFormats = await BarcodeDetector.getSupportedFormats();
    const formats = SCANNER_FORMATS.filter((format) => supportedFormats.includes(format));
    if (!formats.length) {
      els.scannerState.textContent = "No supported barcode formats";
      return;
    }
    scannerStream = await openScannerStream();
    scannerTrack = scannerStream.getVideoTracks()[0] || null;
    els.scannerVideo.srcObject = scannerStream;
    await els.scannerVideo.play();
    await prepareScannerCamera();
    els.videoFrame.classList.add("active");
    els.toggleScanner.title = "Stop scanner";
    els.toggleScanner.setAttribute("aria-label", "Stop scanner");
    els.scannerState.textContent = `Hold barcode inside the box`;
    const detector = new BarcodeDetector({ formats });
    scanTimer = window.setInterval(async () => {
      if (!scannerStream || scannerBusy) return;
      scannerBusy = true;
      try {
        const codes = await detector.detect(els.scannerVideo);
        const guidedCode = codes.find(codeInsideScanGuide);
        if (guidedCode) {
          handleQr(guidedCode.rawValue);
        } else if (codes.length) {
          els.scannerState.textContent = "Move barcode inside the box";
        } else {
          emptyScanFrames += 1;
          if (emptyScanFrames >= 1) resetScannerReadiness();
        }
      } catch {
        els.scannerState.textContent = "Scanner paused";
      } finally {
        scannerBusy = false;
      }
    }, BARCODE_SCAN_INTERVAL_MS);
  } catch {
    els.scannerState.textContent = "Camera unavailable";
  }
}

async function startZxingScanner() {
  if (!window.ZXingBrowser?.BrowserMultiFormatReader) {
    els.scannerState.textContent = "Camera scanning unsupported here";
    return;
  }

  const reader = createFastZxingReader();
  els.videoFrame.classList.add("active");
  els.toggleScanner.title = "Stop scanner";
  els.toggleScanner.setAttribute("aria-label", "Stop scanner");
  els.scannerState.textContent = "Starting iPhone scanner";

  const onResult = (result) => {
    if (!result) return;
    const code = result.getText ? result.getText() : result.text;
    if (code) handleQr(code);
  };

  try {
    zxingControls = await reader.decodeFromConstraints({ video: fastVideoConstraints(), audio: false }, els.scannerVideo, onResult);
  } catch {
    zxingControls = await reader.decodeFromConstraints({ video: fallbackVideoConstraints(), audio: false }, els.scannerVideo, onResult);
  }

  scannerStream = els.scannerVideo.srcObject;
  scannerTrack = scannerStream?.getVideoTracks?.()[0] || null;
  await prepareScannerCamera();
  els.scannerState.textContent = "Hold barcode inside the box";
}

function createFastZxingReader() {
  const hints = new Map();
  const barcodeFormat = window.ZXingBrowser?.BarcodeFormat || {};
  const formatNames = ["EAN_13", "EAN_8", "UPC_A", "UPC_E", "CODE_128", "CODE_39", "CODE_93", "ITF", "CODABAR", "QR_CODE"];
  const formats = formatNames.map((name) => barcodeFormat[name]).filter((format) => format !== undefined);
  if (formats.length) hints.set(ZXING_HINT_POSSIBLE_FORMATS, formats);
  return new ZXingBrowser.BrowserMultiFormatReader(hints, {
    delayBetweenScanAttempts: ZXING_SCAN_INTERVAL_MS,
    delayBetweenScanSuccess: 180,
    tryPlayVideoTimeout: 2500
  });
}

async function openScannerStream() {
  try {
    return await navigator.mediaDevices.getUserMedia({ video: fastVideoConstraints(), audio: false });
  } catch {
    return navigator.mediaDevices.getUserMedia({ video: fallbackVideoConstraints(), audio: false });
  }
}

function fastVideoConstraints() {
  return {
    facingMode: { ideal: "environment" },
    width: { ideal: 1920 },
    height: { ideal: 1080 },
    frameRate: { ideal: 60, min: 30 },
    advanced: [
      { focusMode: "continuous" },
      { exposureMode: "continuous" },
      { whiteBalanceMode: "continuous" }
    ]
  };
}

function fallbackVideoConstraints() {
  return {
    facingMode: { ideal: "environment" },
    width: { ideal: 1280 },
    height: { ideal: 720 },
    frameRate: { ideal: 30 }
  };
}

async function prepareScannerCamera() {
  if (!scannerTrack) return;
  els.scannerTools.hidden = false;
  const capabilities = scannerTrack.getCapabilities ? scannerTrack.getCapabilities() : {};
  const settings = scannerTrack.getSettings ? scannerTrack.getSettings() : {};

  if (capabilities.zoom) {
    els.zoomRange.min = capabilities.zoom.min;
    els.zoomRange.max = capabilities.zoom.max;
    els.zoomRange.step = capabilities.zoom.step || 0.1;
    const targetZoom = Math.min(capabilities.zoom.max, Math.max(capabilities.zoom.min, settings.zoom || SCANNER_ZOOM_TARGET));
    els.zoomRange.value = targetZoom;
    await applyCameraConstraint({ zoom: targetZoom });
  } else {
    els.zoomRange.min = 1;
    els.zoomRange.max = 1;
    els.zoomRange.value = 1;
    els.zoomRange.disabled = true;
  }

  if (capabilities.torch) {
    els.torchButton.hidden = false;
    els.torchButton.textContent = "Torch";
  } else {
    els.torchButton.hidden = true;
  }
}

async function applyCameraConstraint(constraint) {
  if (!scannerTrack || !scannerTrack.applyConstraints) return;
  try {
    await scannerTrack.applyConstraints({ advanced: [constraint] });
  } catch {
    // Some browsers report a capability but reject the exact constraint.
  }
}

async function setScannerZoom() {
  if (!scannerTrack) return;
  await applyCameraConstraint({ zoom: Number(els.zoomRange.value) });
}

async function toggleTorch() {
  if (!scannerTrack) return;
  torchOn = !torchOn;
  await applyCameraConstraint({ torch: torchOn });
  els.torchButton.textContent = torchOn ? "Torch on" : "Torch";
}

function stopScanner() {
  if (scanTimer) window.clearInterval(scanTimer);
  scanTimer = null;
  scannerBusy = false;
  torchOn = false;
  if (zxingControls?.stop) {
    zxingControls.stop();
  }
  zxingControls = null;
  resetScannerReadiness();
  if (scannerStream) {
    scannerStream.getTracks().forEach((track) => track.stop());
  }
  scannerStream = null;
  scannerTrack = null;
  els.scannerVideo.srcObject = null;
  els.videoFrame.classList.remove("active");
  els.scannerTools.hidden = true;
  els.zoomRange.disabled = false;
  els.torchButton.hidden = true;
  els.toggleScanner.title = "Start scanner";
  els.toggleScanner.setAttribute("aria-label", "Start scanner");
  els.scannerState.textContent = "Ready";
}

function notifyLowStock(product) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const unit = product.unit ? ` ${product.unit}` : "";
  new Notification(`Order ${product.name}`, {
    body: `${product.quantity}${unit} left. Reorder below ${product.minStock}${unit}.`
  });
}

async function enableNotifications() {
  if (!("Notification" in window)) {
    els.scannerState.textContent = "Notifications unavailable";
    return;
  }
  const permission = await Notification.requestPermission();
  els.scannerState.textContent = permission === "granted" ? "Notifications on" : "Notifications off";
}

function isMediaPickerOpen() {
  return mediaPickerActive;
}

function finishMediaPicker(delay = 500) {
  window.setTimeout(() => {
    mediaPickerActive = false;
  }, delay);
}

function openPhotoPicker(input) {
  if (!input) return;
  mediaPickerActive = true;
  if (hiddenLockTimer) {
    clearTimeout(hiddenLockTimer);
    hiddenLockTimer = null;
  }
  input.value = "";
  input.click();
  finishMediaPicker(15000);
}

function scheduleBackgroundLock() {
  if (hiddenLockTimer) clearTimeout(hiddenLockTimer);
  if (isMediaPickerOpen()) return;
  hiddenLockTimer = window.setTimeout(() => {
    hiddenLockTimer = null;
    if (!isMediaPickerOpen() && document.hidden) lockForNextOpen();
  }, 1200);
}

function clearBackgroundLock() {
  if (!hiddenLockTimer) return;
  clearTimeout(hiddenLockTimer);
  hiddenLockTimer = null;
}

function showPinLock() {
  pinUnlocked = false;
  if (scannerStream) stopScanner();
  els.pinLock.hidden = false;
  document.body.classList.add("locked");
  els.pinInput.value = "";
  els.pinMessage.textContent = "";
  els.pinTitle.textContent = "Unlock StockFlow";
  els.pinHelp.textContent = "Enter the built-in PIN to continue.";
  els.pinSubmitButton.textContent = "Unlock";
  els.pinCancelButton.hidden = true;
  setTimeout(() => els.pinInput.focus(), 50);
}

function hidePinLock() {
  pinUnlocked = true;
  lockWhenVisible = false;
  els.pinLock.hidden = true;
  document.body.classList.remove("locked");
}

function submitPinLock() {
  const pin = els.pinInput.value.trim();
  if (pin !== FIXED_PIN) {
    els.pinMessage.textContent = "Wrong PIN";
    return;
  }
  hidePinLock();
  els.scannerState.textContent = "Unlocked";
}

function initializePinLock() {
  showPinLock();
}

function lockForNextOpen() {
  if (!pinUnlocked || isMediaPickerOpen()) return;
  pinUnlocked = false;
  lockWhenVisible = true;
  if (scannerStream) stopScanner();
}

function lockIfReturningToApp() {
  if (isMediaPickerOpen()) {
    finishMediaPicker();
    return;
  }
  if (pinUnlocked || els.pinLock.hidden === false || !lockWhenVisible) return;
  showPinLock();
}

function selectedScanProduct() {
  return products.find((product) => product.id === selectedScanProductId);
}

function quickStockIn() {
  const product = selectedScanProduct();
  if (!product) return;
  setActiveView("stockin");
  selectStockInProduct(product.qrCode);
}

function quickRestock() {
  const product = selectedScanProduct();
  if (!product) return;
  setActiveView("restock");
  selectRestockProduct(product.qrCode);
}

function quickEditProduct() {
  const product = selectedScanProduct();
  if (!product) return;
  setActiveView("product");
  editProduct(product.id);
}

function quickOrderProduct() {
  const product = selectedScanProduct();
  if (!product) return;
  if (product.orderUrl) {
    window.open(product.orderUrl, "_blank", "noreferrer");
    return;
  }
  setActiveView("orders");
  els.scannerState.textContent = productStatus(product) ? "Product is in order list" : "No order link saved";
}

function backupPayload() {
  return {
    app: "StockFlow",
    appVersion: APP_VERSION,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    products,
    restocks,
    stockIns,
    orders,
    activities
  };
}

function exportData() {
  const blob = new Blob([JSON.stringify(backupPayload(), null, 2)], { type: "application/json" });
  downloadBlob(blob, `stockflow-${new Date().toISOString().slice(0, 10)}.json`);
  markBackupExported();
}

function markBackupExported() {
  localStorage.setItem(BACKUP_KEY, new Date().toISOString());
  els.scannerState.textContent = "Backup exported";
  render();
}

function exportCsvData() {
  const fields = [
    "name",
    "qrCode",
    "quantity",
    "minStock",
    "targetStock",
    "sku",
    "unit",
    "category",
    "expiryDate",
    "location",
    "supplier",
    "orderUrl",
    "notes"
  ];
  const rows = [
    fields,
    ...products.map((product) => fields.map((field) => product[field] ?? ""))
  ];
  const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  downloadBlob(blob, `stockflow-products-${new Date().toISOString().slice(0, 10)}.csv`);
  els.scannerState.textContent = "CSV exported";
}

function csvEscape(value) {
  const text = String(value ?? "");
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function importData(file) {
  if (!file) return;
  const importLabel = file.name.toLowerCase().endsWith(".csv") ? "CSV" : "backup";
  els.scannerState.textContent = `Reading ${importLabel}`;
  if (els.importStatusText) els.importStatusText.textContent = `Reading ${file.name}`;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const text = String(reader.result || "");
    try {
      if (file.name.toLowerCase().endsWith(".csv") || !/^\s*[\[{]/.test(text)) {
        importCsvProducts(text);
      } else {
        importJsonData(text);
      }
    } catch {
      els.scannerState.textContent = "Import failed";
      if (els.importStatusText) els.importStatusText.textContent = "Import failed. Check the file and try again.";
    } finally {
      els.importFile.value = "";
    }
  });
  reader.addEventListener("error", () => {
    els.scannerState.textContent = "Import failed";
    if (els.importStatusText) els.importStatusText.textContent = "Could not read the selected file.";
    els.importFile.value = "";
  });
  reader.readAsText(file);
}

function importJsonData(text) {
  const imported = JSON.parse(text);
  const payload = backupSource(imported);
  const importedProducts = Array.isArray(imported) ? imported : firstArray(payload, imported, "products", "inventory", "items");
  if (!Array.isArray(importedProducts)) throw new Error("Bad file");
  captureUndo("import");
  products = importedProducts.map(normalizeProduct);
  restocks = firstArray(payload, imported, "restocks", "restockList").map(normalizeRestock).filter(Boolean);
  stockIns = firstArray(payload, imported, "stockIns", "stockIn", "stockInHistory").map(normalizeStockIn).filter(Boolean);
  orders = firstArray(payload, imported, "orders", "orderList").map(normalizeOrder).filter(Boolean);
  activities = firstArray(payload, imported, "activities", "activity").map(normalizeActivity).filter(Boolean);
  dedupeProducts({ persist: false });
  saveProducts();
  saveRestocks();
  saveStockIns();
  saveOrders();
  saveActivities();
  clearForm();
  render();
  els.scannerState.textContent = "Backup imported";
}

function backupSource(imported) {
  if (!imported || Array.isArray(imported) || typeof imported !== "object") return imported;
  if (imported.data && typeof imported.data === "object") return imported.data;
  if (imported.state && typeof imported.state === "object") return imported.state;
  return imported;
}

function firstArray(...values) {
  const sources = values.filter((value) => value && typeof value === "object" && !Array.isArray(value));
  const names = values.filter((value) => typeof value === "string");
  for (const source of sources) {
    for (const name of names) {
      if (Array.isArray(source[name])) return source[name];
    }
  }
  return [];
}

function importCsvProducts(text) {
  const rows = parseCsv(text.replace(/^\uFEFF/, "")).filter((row) => row.some((cell) => cleanCsvCell(cell)));
  if (rows.length < 2) throw new Error("No rows");

  const beforeImport = cloneState();
  let headers = [];
  let currentCategory = "";
  let addedCount = 0;
  let updatedCount = 0;
  let skippedCount = 0;

  rows.forEach((row) => {
    const sectionCategory = csvSectionCategory(row);
    if (sectionCategory) {
      currentCategory = sectionCategory;
      return;
    }

    if (isCsvHeaderRow(row)) {
      headers = row.map(csvHeaderKey);
      return;
    }

    if (!headers.length) return;

    const get = (...names) => getCsvValue(row, headers, names);
    const rawName = get("name", "product", "product name", "description", "item description");
    const rawCode = get("qrCode", "qr", "barcode", "bar code", "code", "qr barcode");
    if (isCsvSummaryRow(row, rawName, rawCode)) {
      skippedCount += 1;
      return;
    }
    if (!rawName && !rawCode) return;

    const rawQuantity = get("quantity", "stock", "qty", "stock level", "stock on hand", "on hand");
    const rawMinStock = get("minStock", "reorderBelow", "reorder", "minimum stock", "min qty", "minimum quantity");
    const rawTargetStock = get("targetStock", "orderUpTo", "target", "order up to", "max stock");
    const rawCategory = get("category", "subcategory", "sub category", "department") || currentCategory;
    const product = normalizeProduct({
      name: rawName || rawCode || "Unnamed product",
      qrCode: rawCode,
      quantity: csvNumber(rawQuantity),
      minStock: csvNumber(rawMinStock),
      targetStock: rawTargetStock ? csvNumber(rawTargetStock) : csvNumber(rawMinStock),
      sku: get("sku", "prod num", "product number", "product code", "item code"),
      unit: get("unit", "pack size", "size"),
      category: rawCategory,
      expiryDate: get("expiryDate", "expiry", "expiry date", "expiration date", "best before"),
      location: get("location", "shelf"),
      supplier: get("supplier", "wholesaler", "vendor"),
      orderUrl: get("orderUrl", "orderLink", "order link"),
      notes: csvImportNotes(get, row, rawCategory)
    });

    const existing = findProductByCode(product.qrCode);
    if (existing) {
      Object.assign(existing, {
        ...product,
        id: existing.id,
        quantity: rawQuantity ? product.quantity : existing.quantity,
        minStock: rawMinStock ? product.minStock : existing.minStock,
        targetStock: rawTargetStock || rawMinStock ? product.targetStock : existing.targetStock,
        sku: product.sku || existing.sku,
        unit: product.unit || existing.unit,
        category: product.category || existing.category,
        expiryDate: product.expiryDate || existing.expiryDate,
        location: product.location || existing.location,
        supplier: product.supplier || existing.supplier,
        orderUrl: product.orderUrl || existing.orderUrl,
        notes: mergeCsvNotes(existing.notes, product.notes),
        photo: existing.photo,
        batches: Array.isArray(existing.batches) ? existing.batches : [],
        updatedAt: new Date().toISOString()
      });
      addActivity("import", existing, `${existing.name} updated from CSV`);
      updatedCount += 1;
      return;
    }

    products.push(product);
    addActivity("import", product, `${product.name} imported from CSV`);
    addedCount += 1;
  });

  const importedCount = addedCount + updatedCount;
  if (!importedCount) {
    els.scannerState.textContent = "No products found in CSV";
    if (els.importStatusText) els.importStatusText.textContent = "No products found. Check that the file has Barcode and Description columns.";
    return;
  }

  undoSnapshot = { label: "CSV import", state: beforeImport };
  updateUndoButton();
  dedupeProducts({ persist: false });
  saveProducts();
  clearForm();
  render();
  const summary = `CSV import: ${addedCount} added, ${updatedCount} updated, ${skippedCount} skipped`;
  els.scannerState.textContent = summary;
  if (els.importStatusText) els.importStatusText.textContent = summary;
}

function cleanCsvCell(value) {
  let text = String(value ?? "").trim();
  if (text.startsWith("=")) text = text.slice(1).trim();
  if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'"))) {
    text = text.slice(1, -1);
  }
  return text.trim();
}

function csvHeaderKey(value) {
  return cleanCsvCell(value).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getCsvValue(row, headers, names) {
  const keys = names.map(csvHeaderKey);
  const index = headers.findIndex((header) => keys.includes(header));
  return index >= 0 ? cleanCsvCell(row[index]) : "";
}

function isCsvHeaderRow(row) {
  const keys = row.map(csvHeaderKey);
  const hasCode = keys.some((key) => ["qrcode", "qr", "barcode", "barcodevalue", "code", "qrbarcode"].includes(key));
  const hasName = keys.some((key) => ["name", "product", "productname", "description", "itemdescription"].includes(key));
  return hasCode && hasName;
}

function csvSectionCategory(row) {
  const cells = row.map(cleanCsvCell).filter(Boolean);
  if (cells.length < 2 || !/products in sub category/i.test(cells[1])) return "";
  return mapStockReportCategory(cells[0]);
}

function mapStockReportCategory(value) {
  const text = cleanCsvCell(value).replace(/^alcohol\s+/i, "").replace(/\s+pm$/i, "").trim();
  const lower = text.toLowerCase();
  if (lower.includes("beer")) return "Beers";
  if (lower.includes("wine")) return "Wines";
  if (lower.includes("cider")) return "Ciders";
  if (lower.includes("cocktail")) return "Cocktails";
  if (lower.includes("spirit")) return "Spirits";
  return text || cleanCsvCell(value);
}

function isCsvSummaryRow(row, rawName, rawCode) {
  const firstCell = cleanCsvCell(row[0]).toLowerCase();
  if (/^(sub category totals|category totals|overall totals|totals|overall stock value)/i.test(firstCell)) return true;
  if (!rawName && /totals|products in category|products for wholesaler/i.test(rawCode)) return true;
  return false;
}

function csvNumber(value) {
  const text = cleanCsvCell(value).replace(/[£,\s]/g, "");
  const number = Number(text);
  return Number.isFinite(number) ? number : 0;
}

function csvImportNotes(get, row, category) {
  const existingNotes = get("notes", "note");
  const details = [
    ["Issue", get("issue number", "issue")],
    ["Price", get("price", "retail price")],
    ["Pack cost", get("pack cost")],
    ["Item cost", get("item cost")],
    ["Stock value", get("stock value")],
    ["Source category", category]
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join(" | ");
  return [existingNotes, details].filter(Boolean).join("\n");
}

function mergeCsvNotes(existingNotes, importNotes) {
  const notes = [existingNotes, importNotes]
    .map((note) => String(note || "").trim())
    .filter(Boolean);
  return [...new Set(notes)].join("\n");
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && quoted && next === '"') {
      value += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(value);
      rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value);
  rows.push(row);
  return rows;
}

function readPhoto(file) {
  if (!file) {
    finishMediaPicker();
    return;
  }
  els.scannerState.textContent = "Preparing photo";
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const image = new Image();
    image.addEventListener("load", () => {
      try {
        const maxSize = 800;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas unavailable");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        currentPhoto = canvas.toDataURL("image/jpeg", 0.68);
        els.photoPreview.src = currentPhoto;
        els.scannerState.textContent = "Photo ready";
      } catch {
        currentPhoto = reader.result;
        els.photoPreview.src = currentPhoto;
        els.scannerState.textContent = "Photo ready";
      } finally {
        finishMediaPicker();
      }
    });
    image.addEventListener("error", () => {
      currentPhoto = reader.result;
      els.photoPreview.src = currentPhoto;
      els.scannerState.textContent = "Photo ready";
      finishMediaPicker();
    });
    image.src = reader.result;
  });
  reader.addEventListener("error", () => {
    els.scannerState.textContent = "Could not read photo";
    finishMediaPicker();
  });
  reader.readAsDataURL(file);
}

function handlePhotoInput(event) {
  const input = event.currentTarget;
  readPhoto(input.files?.[0]);
  input.value = "";
}

els.toggleScanner.addEventListener("click", toggleScanner);
els.zoomRange.addEventListener("input", setScannerZoom);
els.torchButton.addEventListener("click", toggleTorch);
els.manualScanButton.addEventListener("click", () => {
  resetScannerReadiness();
  const code = els.manualQr.value.trim();
  if (code) {
    handleQr(code);
    els.manualQr.value = "";
    return;
  }
  toggleScanner();
});
els.manualQr.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    els.manualScanButton.click();
  }
});
els.notifyButton.addEventListener("click", enableNotifications);
els.searchInput.addEventListener("input", () => setSearch(els.searchInput.value));
els.inventorySearchInput.addEventListener("input", () => setSearch(els.inventorySearchInput.value));
els.clearInventorySearchButton.addEventListener("click", () => setSearch(""));
els.sortSelect.addEventListener("change", render);
els.categoryInput.addEventListener("input", syncCategoryChoices);
els.categoryChoices.forEach((button) => {
  button.addEventListener("click", () => setProductCategory(button.dataset.category));
});
els.installButton.addEventListener("click", installApp);
els.pinButton.addEventListener("click", showPinLock);
els.undoButton.addEventListener("click", restoreUndo);
els.viewTabs.forEach((button) => {
  button.addEventListener("click", () => setActiveView(button.dataset.view));
});
document.querySelectorAll(".menu-tile").forEach((button) => {
  button.addEventListener("click", () => setActiveView(button.dataset.view));
});
els.exportButton.addEventListener("click", exportData);
els.csvExportButton.addEventListener("click", exportCsvData);
els.backupNowButton.addEventListener("click", exportData);
els.backupExportButton.addEventListener("click", exportData);
els.backupCsvButton.addEventListener("click", exportCsvData);
els.importFile.addEventListener("change", (event) => importData(event.target.files[0]));
els.newProductButton.addEventListener("click", () => {
  setActiveView("product");
  clearForm("", { focus: false });
});
els.productForm.addEventListener("submit", upsertProduct);
els.productBackButton.addEventListener("click", backToMainMenu);
els.clearButton.addEventListener("click", () => clearForm());
els.deleteButton.addEventListener("click", deleteProduct);
els.quickStockInButton.addEventListener("click", quickStockIn);
els.quickRestockButton.addEventListener("click", quickRestock);
els.quickEditButton.addEventListener("click", quickEditProduct);
els.quickOrderButton.addEventListener("click", quickOrderProduct);
els.pinSubmitButton.addEventListener("click", submitPinLock);
els.pinCancelButton.addEventListener("click", hidePinLock);
els.pinInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    els.pinSubmitButton.click();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    scheduleBackgroundLock();
  } else {
    clearBackgroundLock();
    lockIfReturningToApp();
  }
});
window.addEventListener("pagehide", () => {
  if (!isMediaPickerOpen()) lockForNextOpen();
});
window.addEventListener("focus", lockIfReturningToApp);
els.photoCameraButton.addEventListener("click", () => openPhotoPicker(els.photoCameraInput));
els.photoUploadButton.addEventListener("click", () => openPhotoPicker(els.photoUploadInput));
els.photoCameraInput.addEventListener("change", handlePhotoInput);
els.photoUploadInput.addEventListener("change", handlePhotoInput);
els.viewCurrentPhotoButton.addEventListener("click", () => {
  const productName = els.nameInput.value.trim() || "Product photo";
  openPhotoViewer(currentPhoto || placeholderImage(productName), productName, "Current product photo");
});
els.photoViewerBackButton.addEventListener("click", closePhotoViewer);
els.photoViewer.addEventListener("click", (event) => {
  if (event.target === els.photoViewer) closePhotoViewer();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !els.photoViewer.hidden) closePhotoViewer();
});
els.restockScanButton.addEventListener("click", () => selectRestockProduct(els.restockQrInput.value.trim()));
els.restockQrInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    els.restockScanButton.click();
  }
});
els.restockQtyInput.addEventListener("input", validateRestockQuantity);
els.restockAddButton.addEventListener("click", addRestockItem);
els.clearRestockButton.addEventListener("click", clearRestockList);
els.undoRestockClearButton.addEventListener("click", restoreUndo);
els.restockBackButton.addEventListener("click", backToMainMenu);
els.stockInFindButton.addEventListener("click", () => selectStockInProduct(els.stockInCodeInput.value.trim()));
els.stockInCodeInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    els.stockInFindButton.click();
  }
});
els.stockInQtyInput.addEventListener("input", validateStockInQuantity);
els.stockInAddButton.addEventListener("click", addStockInItem);
els.clearStockInButton.addEventListener("click", clearStockInList);
els.stockInBackButton.addEventListener("click", backToMainMenu);
els.ordersBackButton.addEventListener("click", backToMainMenu);
els.orderPdfButton.addEventListener("click", exportOrderPdf);
els.copyOrderListButton.addEventListener("click", copyOrderList);
els.undoOrderClearButton.addEventListener("click", restoreUndo);
els.clearAllOrdersButton.addEventListener("click", clearAllOrders);
els.filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    els.filters.forEach((item) => item.classList.toggle("active", item === button));
    render();
  });
});

function viewFromHash() {
  const view = location.hash.replace("#", "");
  return ["home", "inventory", "restock", "stockin", "orders", "backup"].includes(view) ? view : "home";
}

clearForm("", { focus: false });
setActiveView(viewFromHash());
window.addEventListener("hashchange", () => {
  setActiveView(viewFromHash());
});
render();
initializePinLock();
