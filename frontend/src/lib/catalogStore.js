"use client";

import { PRODUCTS as INITIAL_PRODUCTS } from "@/data/products";

const STORAGE_KEY = "nutshub_catalog_override_v3";
const LISTENERS = new Set();
let memoryCatalog = null;

async function postJsonWithPhpFallback(nextUrl, phpUrl, options) {
  const token =
    typeof window !== "undefined" ? sessionStorage.getItem("nutshub_admin_token") : null;
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};
  const mergedOptions = {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...authHeaders
    }
  };

  for (const url of [nextUrl, phpUrl]) {
    try {
      const res = await fetch(url, mergedOptions);
      const ct = res.headers.get("content-type") || "";
      if (res.ok && ct.includes("application/json")) {
        const json = await res.json();
        if (json.success) return json;
      }
    } catch (e) {
      // Fall through to next endpoint
    }
  }
  return null;
}

/**
 * Upload image to server if it's a Base64 Data URL
 */
export async function uploadImageIfNeeded(imageUrl) {
  if (!imageUrl || typeof imageUrl !== "string") return "/images/almonds.png";
  if (!imageUrl.startsWith("data:image")) return imageUrl;

  const json = await postJsonWithPhpFallback("/api/upload", "/api/upload.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: imageUrl })
  });
  if (json?.url) {
    return json.url;
  }
  return imageUrl;
}

/**
 * Fetch fresh catalog from Backend API
 */
export async function fetchCatalogFromApi() {
  try {
    const res = await fetch("/api/products");
    const contentType = res.headers.get("content-type");
    if (res.ok && contentType && contentType.includes("application/json")) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        memoryCatalog = json.data;
        saveCatalogLocal(json.data);
        return json.data;
      }
    }
  } catch (e) {
    console.warn("Error fetching catalog from /api/products:", e);
  }

  // Fallback try products.php for PHP hosting environment
  try {
    const res = await fetch("/api/products.php");
    const contentType = res.headers.get("content-type");
    if (res.ok && contentType && contentType.includes("application/json")) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        memoryCatalog = json.data;
        saveCatalogLocal(json.data);
        return json.data;
      }
    }
  } catch (e) {}

  return getCatalog();
}

/**
 * Get current catalog from memory/localStorage or fallback to INITIAL_PRODUCTS
 */
export function getCatalog() {
  if (memoryCatalog) return memoryCatalog;
  if (typeof window === "undefined") {
    return INITIAL_PRODUCTS;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryCatalog = parsed;
        return parsed;
      }
    }
  } catch (e) {
    console.error("Error reading catalog from localStorage:", e);
  }
  memoryCatalog = INITIAL_PRODUCTS;
  return INITIAL_PRODUCTS;
}

function saveCatalogLocal(newCatalog) {
  memoryCatalog = newCatalog;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newCatalog));
    } catch (e) {
      console.error("Error saving catalog to localStorage:", e);
    }
  }
  LISTENERS.forEach((cb) => cb(newCatalog));
}

/**
 * Add a new product (sends to API & updates local store)
 */
export async function addProduct(productData) {
  const current = getCatalog();
  const id = productData.id || productData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  // Handle server image upload if Base64
  const serverImage = await uploadImageIfNeeded(productData.image);

  const newProduct = {
    id,
    code: String(Math.floor(1000 + Math.random() * 9000)),
    name: productData.name,
    category: productData.category || "almonds-nuts",
    badge: productData.badge || "premium",
    desc: productData.desc || "",
    price: productData.price.startsWith("₹") ? productData.price : `₹${productData.price}`,
    unit: productData.unit || "250g",
    priceKg: productData.priceKg ? (productData.priceKg.startsWith("₹") ? productData.priceKg : `₹${productData.priceKg}`) : `₹${parseFloat(productData.price.replace(/[^\d.]/g, "")) * 4}`,
    image: serverImage,
    tags: productData.tags ? (Array.isArray(productData.tags) ? productData.tags : productData.tags.split(",").map(t => t.trim())) : ["NutsHub", "Fresh"],
    fullDesc: productData.fullDesc || productData.desc || "",
    nutrition: productData.nutrition || { protein: "18g / 100g", calcium: "120mg / 100g", iron: "3.5mg / 100g" },
    benefits: productData.benefits || ["Energy Boost", "Heart Health", "Rich Nutrition"],
    medicalUses: productData.medicalUses || "Supports daily vitality and natural immunity.",
    eatingAdvice: productData.eatingAdvice || "Consume daily for optimal health benefits."
  };

  const updated = [newProduct, ...current];
  saveCatalogLocal(updated);

  // Sync to Next.js API or Hostinger PHP/MySQL backend
  await postJsonWithPhpFallback("/api/products", "/api/products.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct)
  });

  return newProduct;
}

/**
 * Update product by ID (sends to API & updates local store)
 */
export async function updateProduct(id, updatedFields) {
  if (updatedFields.image) {
    updatedFields.image = await uploadImageIfNeeded(updatedFields.image);
  }

  const current = getCatalog();
  const updated = current.map((item) => {
    if (item.id === id) {
      const price = updatedFields.price ? (updatedFields.price.startsWith("₹") ? updatedFields.price : `₹${updatedFields.price}`) : item.price;
      const priceKg = updatedFields.priceKg ? (updatedFields.priceKg.startsWith("₹") ? updatedFields.priceKg : `₹${updatedFields.priceKg}`) : item.priceKg;
      return {
        ...item,
        ...updatedFields,
        price,
        priceKg
      };
    }
    return item;
  });
  saveCatalogLocal(updated);

  // Sync to Next.js API or Hostinger PHP/MySQL backend
  await postJsonWithPhpFallback(
    `/api/products/${encodeURIComponent(id)}`,
    `/api/products.php?id=${encodeURIComponent(id)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...updatedFields, id })
    }
  );
}

/**
 * Delete product by ID
 */
export async function deleteProduct(id) {
  const current = getCatalog();
  const updated = current.filter((item) => item.id !== id);
  saveCatalogLocal(updated);

  await postJsonWithPhpFallback(
    `/api/products/${encodeURIComponent(id)}`,
    `/api/products.php?id=${encodeURIComponent(id)}`,
    { method: "DELETE" }
  );
}

/**
 * Reset catalog back to initial state
 */
export function resetCatalog() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
  memoryCatalog = INITIAL_PRODUCTS;
  LISTENERS.forEach((cb) => cb(INITIAL_PRODUCTS));
}

/**
 * Subscribe to catalog updates with cross-tab sync
 */
export function subscribeCatalog(callback) {
  LISTENERS.add(callback);
  fetchCatalogFromApi().then((data) => callback(data));

  const handleStorageChange = (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        const updated = JSON.parse(e.newValue);
        if (Array.isArray(updated)) {
          memoryCatalog = updated;
          callback(updated);
        }
      } catch (err) {}
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageChange);
  }

  return () => {
    LISTENERS.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

/**
 * Export catalog as downloadable JSON file
 */
export function exportCatalogJson() {
  const data = getCatalog();
  const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.setAttribute("href", jsonStr);
  downloadAnchor.setAttribute("download", `nutshub_products_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
