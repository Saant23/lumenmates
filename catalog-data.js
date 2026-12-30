const CATEGORIES = [
  "Todos",
  "Mates",
  "Termos",
  "Bombillas",
  "Yerbas",
  "Accesorios y Bolsos",
];

const EDITABLE_CATEGORIES = CATEGORIES.slice(1);

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Mate Criollo Calabaza Con Base",
    subtitle: "Base de cuero crudo",
    category: "Mates",
    price: 30000,
    image: "",
    gallery: [],
    description: "Calabaza artesanal de dos partes con base de cuero crudo cosida a mano.",
  },
  {
    id: 2,
    name: "Mate Imperial Algarrobo",
    subtitle: "Virola de acero cincelado",
    category: "Mates",
    price: 40000,
    image: "",
    gallery: [],
    description: "Mate imperial de algarrobo macizo con virola de acero cincelado.",
  },
  {
    id: 3,
    name: "Mate Torpedo Calabaza Alpaca",
    subtitle: "Virola cincelada",
    category: "Mates",
    price: 40000,
    image: "",
    gallery: [],
    description: "Calabaza torpedo con virola de alpaca cincelada y base cosida a mano.",
  },
  {
    id: 4,
    name: "Mate galleta",
    subtitle: "Base de cuero negro",
    category: "Mates",
    price: 35000,
    image: "",
    gallery: [],
    description: "Calabaza galleta con base de cuero negro cosida a mano.",
  },
  {
    id: 5,
    name: "Torpedo con base",
    subtitle: "",
    category: "Mates",
    price: 40000,
    image: "",
    gallery: [],
    description: "Torpedo de calabaza con virola de acero y base de cuero cosida.",
  },
  {
    id: 20,
    name: "Mate Imperial Calabaza",
    subtitle: "Virola cincelada",
    category: "Mates",
    price: 40000,
    image: "",
    gallery: [],
    description: "Mate imperial de calabaza forrado en cuero negro con virola cincelada.",
  },
  {
    id: 6,
    name: "Termo Media manija 1L",
    subtitle: "",
    category: "Termos",
    price: 30000,
    image: "",
    gallery: [],
    description: "Termo de 1 litro con manija y pico rojo, disponible en negro mate y acero inoxidable.",
    variants: [
      {
        id: "negro",
        label: "Negro mate (pico rojo)",
        shortLabel: "Negro mate",
        color: "#1F1D1A",
        image: "",
        gallery: [],
      },
      {
        id: "acero",
        label: "Acero inoxidable / plateado (pico rojo)",
        shortLabel: "Acero inox.",
        color: "#CBD5E1",
        image: "",
        gallery: [],
      },
    ],
  },
  {
    id: 7,
    name: "Termo System 1L Sin Manija",
    subtitle: "",
    category: "Termos",
    price: 40000,
    image: "",
    gallery: [],
    description: "Termo System de 1 litro sin manija, con vaso y tapa con pico plegable.",
  },
  {
    id: 8,
    name: "Termo Mate System 1200ml con manija",
    subtitle: "",
    category: "Termos",
    price: 50000,
    image: "",
    gallery: [],
    description: "Termo Mate System de 1200 ml con manija plegable y vaso acerado.",
  },
  {
    id: 9,
    name: "Bombillas alpaca",
    subtitle: "",
    category: "Bombillas",
    price: 20000,
    image: "",
    gallery: [],
    description: "Bombilla de alpaca con detalle dorado y filtro perforado.",
  },
  {
    id: 10,
    name: "Bombillas acero",
    subtitle: "",
    category: "Bombillas",
    price: 12000,
    image: "",
    gallery: [],
    description: "Bombilla de acero inoxidable con caño torneado y filtro perforado.",
  },
  {
    id: 11,
    name: "Yerba Mate 500grs MAYORISTA",
    subtitle: "",
    category: "Yerbas",
    price: 5000,
    image: "",
    gallery: [],
    description: "Yerba mate Ril Store, paquete de 500 g con palo.",
  },
  {
    id: 12,
    name: "Yerba Mate 500grs PATAGONIA",
    subtitle: "",
    category: "Yerbas",
    price: 8000,
    image: "",
    gallery: [],
    description: "Yerba mate Patagonia Finest Tea & Mate, paquete de 500 g.",
  },
  {
    id: 13,
    name: "Yerbera Gamuzada",
    subtitle: "",
    category: "Accesorios y Bolsos",
    price: 10000,
    image: "",
    gallery: [],
    description: "Yerbera de gamuza con cierre y pullo dorado para llevar tu yerba.",
  },
  {
    id: 15,
    name: "Lata de yerba grande",
    subtitle: "",
    category: "Accesorios y Bolsos",
    price: 5000,
    image: "",
    gallery: [],
    description: "Lata metálica grande con tapa y broche para conservar la yerba.",
  },
  {
    id: 16,
    name: "Lata de yerba chica",
    subtitle: "",
    category: "Accesorios y Bolsos",
    price: 3000,
    image: "",
    gallery: [],
    description: "Lata metálica chica con tapa y broche, práctica para llevar.",
  },
  {
    id: 17,
    name: "Canasta Cuerina",
    subtitle: "",
    category: "Accesorios y Bolsos",
    price: 20000,
    image: "",
    gallery: [],
    description: "Canasta de cuerina trenzada con asa y broches, para mate, termo y yerba.",
  },
  {
    id: 18,
    name: "Bolso Cuerina",
    subtitle: "",
    category: "Accesorios y Bolsos",
    price: 25000,
    image: "",
    gallery: [],
    description: "Bolso de cuerina gamuzada con forro térmico y correa ajustable.",
  },
  {
    id: 19,
    name: "Luz Matera",
    subtitle: "",
    category: "Accesorios y Bolsos",
    price: 5000,
    image: "",
    gallery: [],
    description: "Bombilla con luz integrada que ilumina el mate al servir.",
  },
];

const LumenStore = {
  KEY: "lumen_mates_catalog_v2",

  defaults() {
    return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  },

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (!raw) return this.defaults();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) return this.defaults();
      return parsed.map((p, i) => ({
        id: p.id != null ? p.id : i + 1,
        name: String(p.name || "Sin nombre"),
        subtitle: String(p.subtitle || ""),
        category: EDITABLE_CATEGORIES.includes(p.category) ? p.category : EDITABLE_CATEGORIES[0],
        price: Number(p.price) || 0,
        image: p.image || "",
        gallery: Array.isArray(p.gallery) ? p.gallery.filter(Boolean) : [],
        description: String(p.description || ""),
        ...(Array.isArray(p.variants) && p.variants.length
          ? {
              variants: p.variants.map((v, j) => ({
                id: String(v.id || `var-${j + 1}`),
                label: String(v.label || ""),
                shortLabel: String(v.shortLabel || v.label || ""),
                color: String(v.color || "#1F1D1A"),
                image: v.image || "",
                gallery: Array.isArray(v.gallery) ? v.gallery.filter(Boolean) : [],
              })),
            }
          : {}),
      }));
    } catch (e) {
      console.warn("No se pudo leer el catálogo guardado:", e);
      return this.defaults();
    }
  },

  save(products) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(products));
      return { ok: true };
    } catch (e) {
      return {
        ok: false,
        error:
          e && e.name === "QuotaExceededError"
            ? "Sin espacio en el navegador. Probá usar menos fotos o exportar y limpiar imágenes grandes."
            : "No se pudo guardar el catálogo: " + (e && e.message ? e.message : "error desconocido"),
      };
    }
  },

  reset() {
    try {
      localStorage.removeItem(this.KEY);
    } catch (e) {}
    return this.defaults();
  },

  usage() {
    try {
      const bytes = new Blob([localStorage.getItem(this.KEY) || ""]).size;
      return { bytes, kb: Math.round(bytes / 1024), mb: (bytes / 1024 / 1024).toFixed(2) };
    } catch (e) {
      return { bytes: 0, kb: 0, mb: "0.00" };
    }
  },

  compressImage(file, maxSize = 1200, quality = 0.8) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("No se pudo leer el archivo"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Formato de imagen no válido"));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxSize || height > maxSize) {
            const ratio = Math.min(maxSize / width, maxSize / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  },
};
