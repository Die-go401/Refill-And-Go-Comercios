(() => {
  "use strict";

  const STORAGE_KEY = "refillgo_portal_state_v2";

  // ============================================================
  // DEFINICIÓN DE ROLES Y PERMISOS
  // ============================================================
  const ROLE_PERMS = {
    Caja: ["inicio", "caja"],
    Encargado: ["inicio", "caja", "inventario", "reporte-envase", "reposicion", "clientes"],
    "Dueño": [
      "inicio",
      "caja",
      "inventario",
      "reporte-envase",
      "reposicion",
      "clientes",
      "historial",
      "promociones",
      "promocion-nueva",
      "impacto",
      "personal",
      "personal-nuevo",
      "personal-detalle",
      "perfil",
      "perfil-editar",
    ],
  };

  const NAV_ITEMS = [
    { id: "inicio", label: "Inicio", icon: "../assets/icons/0ad2c.svg" },
    { id: "caja", label: "Caja", icon: "../assets/icons/074b4.svg" },
    { id: "inventario", label: "Inventario", icon: "../assets/icons/7b985.svg" },
    { id: "reposicion", label: "Reposición", icon: "../assets/icons/0be6a.svg" },
    { id: "clientes", label: "Clientes y custodia", icon: "../assets/icons/7c31a.svg" },
    { id: "historial", label: "Historial", icon: "../assets/icons/1855d.svg" },
    { id: "promociones", label: "Promociones", icon: "../assets/icons/65762.svg" },
    { id: "impacto", label: "Ahorro e impacto", icon: "../assets/icons/c616c.svg" },
    { id: "personal", label: "Personal", icon: "../assets/icons/85fce.svg" },
    { id: "perfil", label: "Perfil del comercio", icon: "../assets/icons/f1bdd.svg" },
  ];

  // ============================================================
  // DATOS INICIALES (BASADOS EN MOCKUPS DE CAFÉ BROTE)
  // ============================================================
  function buildDefaultState() {
    const custodia = [
      { code: "RG-004102", fecha: "29 sep · 14:20 h", dias: 9, entregadoPor: "Luis Quispe", modelo: "Bowl circular · 750 ml" },
      { code: "RG-004118", fecha: "30 sep · 09:05 h", dias: 8, entregadoPor: "Lucía Torres", modelo: "Bowl circular · 750 ml" },
      { code: "RG-004127", fecha: "30 sep · 18:40 h", dias: 8, entregadoPor: "Marta Vega", modelo: "Vaso térmico · 12 oz" },
      { code: "RG-004203", fecha: "2 oct · 13:10 h", dias: 6, entregadoPor: "Ana Ríos", modelo: "Bowl circular · 750 ml" },
      { code: "RG-004211", fecha: "2 oct · 19:32 h", dias: 6, entregadoPor: "Luis Quispe", modelo: "Bowl rectangular · 900 ml" },
      { code: "RG-004219", fecha: "2 oct · 21:05 h", dias: 6, entregadoPor: "Diego Huamán", modelo: "Vaso térmico · 12 oz" },
      { code: "RG-004236", fecha: "3 oct · 08:45 h", dias: 5, entregadoPor: "Ana Ríos", modelo: "Bowl circular · 750 ml" },
      { code: "RG-004288", fecha: "4 oct · 12:15 h", dias: 4, entregadoPor: "Lucía Torres", modelo: "Bowl circular · 750 ml" },
      { code: "RG-004310", fecha: "5 oct · 10:30 h", dias: 3, entregadoPor: "Luis Quispe", modelo: "Vaso térmico · 12 oz" },
      { code: "RG-004355", fecha: "6 oct · 16:05 h", dias: 2, entregadoPor: "Marta Vega", modelo: "Bowl rectangular · 900 ml" },
      { code: "RG-004402", fecha: "7 oct · 09:50 h", dias: 1, entregadoPor: "Diego Huamán", modelo: "Bowl circular · 750 ml" },
      { code: "RG-004471", fecha: "8 oct · 11:12 h", dias: 0, entregadoPor: "Lucía Torres", modelo: "Bowl circular · 750 ml" },
    ];
    // Completar hasta 37 envases en custodia (31 en plazo, 3 por vencer, 3 vencidos)
    const workers = ["Lucía Torres", "Luis Quispe", "Marta Vega", "Diego Huamán", "Ana Ríos"];
    for (let i = 0; i < 25; i++) {
      const d = (i % 5) + 1;
      const dayNum = 8 - d;
      custodia.push({
        code: `RG-004${500 + i}`,
        fecha: `${dayNum} oct · ${String(9 + (i % 10)).padStart(2, "0")}:${String((i * 11) % 60).padStart(2, "0")} h`,
        dias: d,
        entregadoPor: workers[i % workers.length],
        modelo: i % 2 === 0 ? "Bowl circular · 750 ml" : "Vaso térmico · 12 oz",
      });
    }

    const pendientesList = [
      { code: "RG-004512", recibido: "Hoy · 09:14 h", estado: "Pendiente de recojo" },
      { code: "RG-004498", recibido: "Hoy · 09:41 h", estado: "Pendiente de recojo" },
      { code: "RG-004531", recibido: "Hoy · 10:05 h", estado: "Pendiente de recojo" },
      { code: "RG-004477", recibido: "Hoy · 11:20 h", estado: "Pendiente de recojo" },
      { code: "RG-004540", recibido: "Hoy · 12:48 h", estado: "Pendiente de recojo" },
      { code: "RG-004502", recibido: "Hoy · 13:15 h", estado: "Pendiente de recojo" },
    ];
    for (let i = 0; i < 12; i++) {
      pendientesList.push({
        code: `RG-0043${10 + i}`,
        recibido: `Hoy · ${String(8 + Math.floor(i / 3)).padStart(2, "0")}:${String((i * 13) % 60).padStart(2, "0")} h`,
        estado: "Pendiente de recojo",
      });
    }

    const historial = [
      { id: "MOV-1042", fecha: "8 oct · 14:27 h", hora: "14:27 h", rango: "hoy", tipo: "Entrega", code: "RG-004102", responsable: "Luis Quispe", registro: "QR" },
      { id: "MOV-1041", fecha: "8 oct · 14:27 h", hora: "14:27 h", rango: "hoy", tipo: "Devolución", code: "RG-004471", responsable: "Ana Ríos", registro: "QR" },
      { id: "MOV-1040", fecha: "8 oct · 14:17 h", hora: "14:17 h", rango: "hoy", tipo: "Entrega", code: "RG-004209", responsable: "Ana Ríos", registro: "QR" },
      { id: "MOV-1039", fecha: "8 oct · 14:17 h", hora: "14:17 h", rango: "hoy", tipo: "Devolución", code: "RG-004346", responsable: "Marta Vega", registro: "QR" },
      { id: "MOV-1038", fecha: "8 oct · 14:15 h", hora: "14:15 h", rango: "hoy", tipo: "Devolución", code: "RG-004443", responsable: "Ana Ríos", registro: "QR" },
      { id: "MOV-1037", fecha: "8 oct · 14:11 h", hora: "14:11 h", rango: "hoy", tipo: "Devolución", code: "RG-004524", responsable: "Lucía Torres", registro: "QR" },
      { id: "MOV-1036", fecha: "8 oct · 14:09 h", hora: "14:09 h", rango: "hoy", tipo: "Devolución", code: "RG-004503", responsable: "Ana Ríos", registro: "QR" },
      { id: "MOV-1035", fecha: "8 oct · 14:05 h", hora: "14:05 h", rango: "hoy", tipo: "Entrega", code: "RG-0482", responsable: "Luis Quispe", registro: "QR" },
      { id: "MOV-1034", fecha: "8 oct · 13:52 h", hora: "13:52 h", rango: "hoy", tipo: "Devolución", code: "RG-0377", responsable: "Luis Quispe", registro: "QR" },
      { id: "MOV-1033", fecha: "8 oct · 13:31 h", hora: "13:31 h", rango: "hoy", tipo: "Entrega", code: "RG-0455", responsable: "Luis Quispe", registro: "Ingreso manual" },
      { id: "MOV-1032", fecha: "8 oct · 12:58 h", hora: "12:58 h", rango: "hoy", tipo: "Entrega", code: "RG-0431", responsable: "Luis Quispe", registro: "QR" },
      { id: "MOV-1031", fecha: "8 oct · 12:40 h", hora: "12:40 h", rango: "hoy", tipo: "Devolución", code: "RG-0312", responsable: "Luis Quispe", registro: "QR" },
      { id: "MOV-1030", fecha: "8 oct · 12:12 h", hora: "12:12 h", rango: "hoy", tipo: "Entrega", code: "RG-0419", responsable: "Luis Quispe", registro: "QR" },
      { id: "MOV-1029", fecha: "8 oct · 11:50 h", hora: "11:50 h", rango: "hoy", tipo: "Entrega", code: "RG-004428", responsable: "Marta Vega", registro: "QR" },
      { id: "MOV-1028", fecha: "8 oct · 11:34 h", hora: "11:34 h", rango: "hoy", tipo: "Devolución", code: "RG-004204", responsable: "Diego Huamán", registro: "QR" },
      { id: "MOV-1027", fecha: "8 oct · 11:15 h", hora: "11:15 h", rango: "hoy", tipo: "Entrega", code: "RG-004097", responsable: "Lucía Torres", registro: "QR" },
    ];
    // Completar 42 movimientos de hoy (24 entregas, 18 devoluciones)
    let entregas = historial.filter((h) => h.tipo === "Entrega").length;
    let devoluciones = historial.filter((h) => h.tipo === "Devolución").length;
    let seq = 1026;
    while (entregas < 24 || devoluciones < 18) {
      const tipo = entregas < 24 ? "Entrega" : "Devolución";
      if (tipo === "Entrega") entregas++;
      else devoluciones++;
      const w = workers[seq % workers.length];
      const hStr = `${String(8 + (seq % 4)).padStart(2, "0")}:${String((seq * 7) % 60).padStart(2, "0")} h`;
      historial.push({
        id: `MOV-${seq}`,
        fecha: `8 oct · ${hStr}`,
        hora: hStr,
        rango: "hoy",
        tipo,
        code: `RG-0${seq}`,
        responsable: w,
        registro: seq % 5 === 0 ? "Ingreso manual" : "QR",
      });
      seq--;
    }
    // Agregar movimientos de días anteriores para probar filtro de fechas
    historial.push(
      { id: "MOV-0980", fecha: "7 oct · 18:10 h", hora: "18:10 h", rango: "7dias", tipo: "Entrega", code: "RG-004402", responsable: "Diego Huamán", registro: "QR" },
      { id: "MOV-0979", fecha: "7 oct · 16:40 h", hora: "16:40 h", rango: "7dias", tipo: "Devolución", code: "RG-004388", responsable: "Marta Vega", registro: "QR" },
      { id: "MOV-0978", fecha: "5 oct · 11:22 h", hora: "11:22 h", rango: "mes", tipo: "Entrega", code: "RG-004310", responsable: "Luis Quispe", registro: "QR" },
      { id: "MOV-0977", fecha: "2 oct · 13:10 h", hora: "13:10 h", rango: "mes", tipo: "Entrega", code: "RG-004203", responsable: "Ana Ríos", registro: "QR" }
    );

    return {
      commerce: {
        name: "Café Brote",
        district: "Miraflores",
        address: "Av. La Paz 640",
        fullAddress: "Av. La Paz 640, Miraflores, Lima",
        phone: "987654321",
        responsible: "Carlos Mendoza · Dueño",
        status: "Comercio activo",
        schedule: [
          { day: "Lunes", open: "07:00", close: "21:00" },
          { day: "Martes", open: "07:00", close: "21:00" },
          { day: "Miércoles", open: "07:00", close: "21:00" },
          { day: "Jueves", open: "07:00", close: "21:00", isToday: true },
          { day: "Viernes", open: "07:00", close: "21:00" },
          { day: "Sábado", open: "08:00", close: "21:00" },
          { day: "Domingo", open: "09:00", close: "18:00" },
        ],
      },
      stock: {
        limpios: 48,
        pendientesRecojo: 18,
        entregadosHoy: 24,
        devueltosHoy: 18,
        alertThreshold: 10,
        maxCapacity: 60,
      },
      pendientesList,
      custodia,
      reposiciones: [
        {
          id: "SOL-0415",
          reposicion: 20,
          recojo: 6,
          ventana: "Vie 9 oct · 09:00–11:00",
          nota: "",
          estado: "Programada",
        },
        {
          id: "SOL-0412",
          reposicion: 40,
          recojo: 18,
          ventana: "Hoy · 15:00–17:00",
          nota: "Tocar timbre de entrada lateral",
          estado: "En camino",
        },
        {
          id: "SOL-0409",
          reposicion: 30,
          recojo: 12,
          ventana: "5 oct · 10:00–12:00",
          nota: "",
          estado: "Completada",
        },
      ],
      nextSolSeq: 416,
      historial,
      promociones: [
        {
          id: "PROMO-1",
          titulo: "10% de descuento en tu compra",
          beneficio: "10% de descuento en cualquier compra",
          puntos: 300,
          desde: "2026-10-01",
          hasta: "2026-10-31",
          vigenciaTexto: "1 oct–31 oct",
          estado: "Activa",
          canjes: 18,
          utilizados: 14,
          couponCode: "BROTE10D",
        },
        {
          id: "PROMO-2",
          titulo: "2x1 en jugos naturales",
          beneficio: "2x1 en jugos naturales de 12 oz",
          puntos: 450,
          desde: "2026-10-05",
          hasta: "2026-10-20",
          vigenciaTexto: "5 oct–20 oct",
          estado: "Activa",
          canjes: 12,
          utilizados: 10,
          couponCode: "BROTE2X1",
        },
        {
          id: "PROMO-3",
          titulo: "Café filtrado gratis",
          beneficio: "1 café filtrado de 8 oz",
          puntos: 200,
          desde: "2026-10-01",
          hasta: "2026-10-15",
          vigenciaTexto: "1 oct–15 oct",
          estado: "Activa",
          canjes: 16,
          utilizados: 14,
          couponCode: "BROTE8A2",
        },
        {
          id: "PROMO-4",
          titulo: "Postre del día gratis",
          beneficio: "1 postre del día con tu almuerzo",
          puntos: 350,
          desde: "2026-09-01",
          hasta: "2026-09-30",
          vigenciaTexto: "1 sep–30 sep",
          estado: "Vencida",
          canjes: 21,
          utilizados: 21,
          couponCode: "BROTEPOS",
        },
        {
          id: "PROMO-5",
          titulo: "15% en pedidos para llevar",
          beneficio: "15% de descuento en pedidos para llevar",
          puntos: 250,
          desde: "2026-08-15",
          hasta: "2026-09-15",
          vigenciaTexto: "15 ago–15 sep",
          estado: "Vencida",
          canjes: 9,
          utilizados: 9,
          couponCode: "BROTE15L",
        },
      ],
      cupones: [
        { code: "BROTE8A2", promoId: "PROMO-3", titulo: "Café americano", beneficio: "1 café americano gratis", puntos: 200, estado: "Disponible" },
        { code: "BROTE10D", promoId: "PROMO-1", titulo: "10% de descuento", beneficio: "10% de descuento en cualquier compra", puntos: 300, estado: "Disponible" },
        { code: "BROTE2X1", promoId: "PROMO-2", titulo: "2x1 en jugos naturales", beneficio: "2x1 en jugos naturales de 12 oz", puntos: 450, estado: "Disponible" },
      ],
      ahorro: {
        gastoMensual: 3000,
        cantidadMensual: 6000,
        envasesMes: 186,
        envasesAgosto: 412,
        envasesSeptiembre: 698,
        lineaBaseGuardada: true,
      },
      staff: [
        {
          id: "USR-1",
          name: "Carlos Mendoza",
          email: "dueno@cafebrote.pe",
          password: "dueno123",
          role: "Dueño",
          status: "Activa",
          createdAt: "10 de agosto de 2026",
          lastAccess: "Hoy · 14:35 h",
          movHoy: 0,
        },
        {
          id: "USR-2",
          name: "Ana Ríos",
          email: "ana.rios@cafebrote.pe",
          password: "encargado123",
          role: "Encargado",
          status: "Activa",
          createdAt: "10 de agosto de 2026",
          lastAccess: "Hoy · 14:32 h",
          movHoy: 10,
        },
        {
          id: "USR-3",
          name: "Lucía Torres",
          email: "lucia.torres@cafebrote.pe",
          password: "caja123",
          role: "Caja",
          status: "Activa",
          createdAt: "12 de agosto de 2026",
          lastAccess: "Hoy · 14:32 h",
          movHoy: 12,
        },
        {
          id: "USR-4",
          name: "Luis Quispe",
          email: "luis.quispe@cafebrote.pe",
          password: "caja123",
          role: "Caja",
          status: "Activa",
          createdAt: "12 de agosto de 2026",
          lastAccess: "Hoy · 14:05 h",
          movHoy: 20,
        },
        {
          id: "USR-5",
          name: "Marta Vega",
          email: "marta.vega@cafebrote.pe",
          password: "caja123",
          role: "Caja",
          status: "Activa",
          createdAt: "15 de agosto de 2026",
          lastAccess: "Hoy · 13:48 h",
          movHoy: 14,
        },
        {
          id: "USR-6",
          name: "Diego Huamán",
          email: "diego.huaman@cafebrote.pe",
          password: "caja123",
          role: "Caja",
          status: "Activa",
          createdAt: "18 de agosto de 2026",
          lastAccess: "Hoy · 12:20 h",
          movHoy: 8,
        },
      ],
      tickets: [],
      nextTicketSeq: 2086,
      sessionUserId: null,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.commerce && Array.isArray(parsed.staff)) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return buildDefaultState();
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  // ============================================================
  // ESTADO DE INTERFAZ (NO PERSISTIDO)
  // ============================================================
  const ui = {
    authScreen: "bienvenida",
    portalView: "inicio",
    cajaTab: "entrega", // entrega | devolucion | cupon
    cajaResult: null,
    clientesFilter: "todos",
    clientesSearch: "",
    clientesSort: "desc",
    clientesPage: 1,
    historialRango: "hoy",
    historialTipo: "Todos",
    historialResp: "Todos",
    historialPage: 1,
    promosFilter: "todas",
    impactoTab: "ahorro", // ahorro | impacto | gasto
    gastoEditing: false,
    personalBanner: null,
    personalSelectedId: null,
    perfilBanner: null,
    promoBanner: null,
    repoQty: 40,
    repoVentana: "Mañana, vie 9 oct · 09:00–12:00",
    repoNota: "",
    reporteTicket: null,
    reportePhotoName: "",
    reportePhotoSize: "",
    reportePhotoDataUrl: "",
    recoveryEmail: "",
    otpSeconds: 582,
    otpInterval: null,
  };

  // ============================================================
  // UTILIDADES
  // ============================================================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function nowTimeStr() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} h`;
  }

  function todayLongEs() {
    return "Jueves, 8 de octubre de 2026";
  }

  function initials(name) {
    return String(name || "?")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || "")
      .join("");
  }

  function formatMoney(n) {
    return `S/ ${Number(n || 0).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function formatPhone(raw) {
    const clean = String(raw || "").replace(/\D/g, "");
    if (clean.length === 9) return `${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
    return raw;
  }

  function formatDateRangeShort(desde, hasta) {
    const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    const fmt = (iso) => {
      const parts = String(iso || "").split("-");
      if (parts.length !== 3) return iso;
      return `${Number(parts[2])} ${months[Number(parts[1]) - 1] || ""}`;
    };
    return `${fmt(desde)}–${fmt(hasta)}`;
  }

  function getCustodiaStatus(dias) {
    if (dias > 7) return "Vencido";
    if (dias >= 6) return "Por vencer";
    return "En plazo";
  }

  function getCurrentUser() {
    if (!state.sessionUserId) return null;
    const u = state.staff.find((s) => s.id === state.sessionUserId);
    if (!u || u.status === "Desactivada") return null;
    return u;
  }

  function canAccess(viewId, user = getCurrentUser()) {
    if (!user) return false;
    const perms = ROLE_PERMS[user.role] || [];
    return perms.includes(viewId);
  }

  let toastTimer = null;
  function notify(msg) {
    const el = $("#toast");
    clearTimeout(toastTimer);
    el.textContent = msg;
    el.classList.add("visible");
    toastTimer = setTimeout(() => el.classList.remove("visible"), 3000);
  }

  // ============================================================
  // DRAWER & MODAL HELPERS
  // ============================================================
  function openDrawer(html) {
    $("#drawer-content").innerHTML = html;
    $("#drawer-backdrop").hidden = false;
  }

  function closeDrawer() {
    $("#drawer-backdrop").hidden = true;
    $("#drawer-content").innerHTML = "";
  }

  function openModal(html) {
    $("#modal-content").innerHTML = html;
    $("#modal-backdrop").hidden = false;
  }

  function closeModal() {
    $("#modal-backdrop").hidden = true;
    $("#modal-content").innerHTML = "";
  }

  $("#drawer-backdrop").addEventListener("click", (e) => {
    if (e.target === $("#drawer-backdrop")) closeDrawer();
  });
  $("#modal-backdrop").addEventListener("click", (e) => {
    if (e.target === $("#modal-backdrop")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeModal();
    }
  });

  // ============================================================
  // NAVEGACIÓN ENTRE PANTALLAS PÚBLICAS Y PORTAL
  // ============================================================
  const PUBLIC_SCREENS = ["bienvenida", "registro", "verificacion", "pendiente", "ingreso", "recuperar", "nueva-clave"];

  function showAuthScreen(id) {
    ui.authScreen = id;
    $$(".screen").forEach((s) => s.classList.remove("active"));
    const target = $(`#screen-${id}`);
    if (target) target.classList.add("active");
    if (id === "ingreso") renderDemoAccounts();
    if (id === "verificacion") startOtpTimer();
    else stopOtpTimer();
    document.title = `Refill & Go · ${id[0].toUpperCase() + id.slice(1)}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigatePortal(viewId, opts = {}) {
    const user = getCurrentUser();
    if (!user) {
      showAuthScreen("ingreso");
      notify("Inicia sesión para acceder al portal.");
      return;
    }
    if (!canAccess(viewId, user)) {
      notify(`Tu rol (${user.role}) no tiene acceso a esta sección.`);
      if (ui.portalView !== "inicio") navigatePortal("inicio");
      return;
    }

    ui.portalView = viewId;
    if (opts.clearCajaResult !== false && viewId !== "caja") ui.cajaResult = null;

    $$(".screen").forEach((s) => s.classList.remove("active"));
    $("#screen-portal").classList.add("active");
    renderShell();
    renderPortalView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderShell() {
    const user = getCurrentUser();
    if (!user) return;

    // Topbar
    $("#topbar-name").textContent = state.commerce.name;
    $("#topbar-address").textContent = `${state.commerce.district} · ${state.commerce.address}`;
    $("#topbar-user-name").textContent = user.name;
    const roleEl = $("#topbar-user-role");
    roleEl.textContent = user.role;
    roleEl.className = `role-badge role-${user.role === "Dueño" ? "dueno" : user.role.toLowerCase()}`;

    // Sidebar filtrado estrictamente por rol
    const activeParent = (() => {
      if (ui.portalView === "reporte-envase") return "inventario";
      if (ui.portalView === "promocion-nueva") return "promociones";
      if (ui.portalView === "personal-nuevo" || ui.portalView === "personal-detalle") return "personal";
      if (ui.portalView === "perfil-editar") return "perfil";
      return ui.portalView;
    })();

    const visibleNav = NAV_ITEMS.filter((item) => canAccess(item.id, user));
    $("#portal-nav").innerHTML = visibleNav
      .map(
        (item) => `
        <button class="nav-link ${activeParent === item.id ? "active" : ""}" type="button" data-portal-nav="${item.id}" title="${esc(item.label)}">
          <img src="${item.icon}" alt="" onerror="this.style.display='none'" />
          <span>${esc(item.label)}</span>
        </button>`
      )
      .join("");
  }

  // ============================================================
  // AUTENTICACIÓN, REGISTRO Y RECUPERACIÓN
  // ============================================================
  function renderDemoAccounts() {
    const container = $("#demo-accounts-list");
    if (!container) return;
    // Mostrar 1 Dueño, 1 Encargado, 1 Caja activa (más cuentas nuevas creadas si existen)
    const activeStaff = state.staff.filter((s) => s.status !== "Desactivada");
    const rolesOrder = ["Dueño", "Encargado", "Caja"];
    const picked = [];
    rolesOrder.forEach((role) => {
      const found = activeStaff.find((s) => s.role === role);
      if (found) picked.push(found);
    });
    container.innerHTML = picked
      .map(
        (acc) => `
        <button type="button" class="demo-account-btn" data-fill-login="${esc(acc.email)}" data-fill-pass="${esc(acc.password)}">
          <strong>${esc(acc.role)} · ${esc(acc.name.split(" ")[0])}</strong>
          <span>${esc(acc.email)}</span>
          <small>Clave: ${esc(acc.password)}</small>
        </button>`
      )
      .join("");
  }

  $("#form-ingreso").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#login-email").value.trim().toLowerCase();
    const pass = $("#login-password").value;
    const err = $("#err-ingreso");
    err.hidden = true;

    const user = state.staff.find((s) => s.email.toLowerCase() === email);
    if (!user || user.password !== pass) {
      err.textContent = "Correo o contraseña incorrectos. Verifica tus datos o usa una cuenta de prueba.";
      err.hidden = false;
      return;
    }
    if (user.status === "Desactivada") {
      err.textContent = "Esta cuenta fue desactivada por el dueño del comercio. Contacta al administrador.";
      err.hidden = false;
      return;
    }

    // Si tenía invitación pendiente, al ingresar queda Activa
    if (user.status === "Invitación enviada") {
      user.status = "Activa";
    }
    user.lastAccess = `Hoy · ${nowTimeStr()}`;
    state.sessionUserId = user.id;
    saveState();

    $("#login-password").value = "";
    notify(`Bienvenido/a, ${user.name} (${user.role})`);
    navigatePortal("inicio");
  });

  $("#btn-logout").addEventListener("click", () => {
    const prev = getCurrentUser();
    state.sessionUserId = null;
    saveState();
    closeDrawer();
    closeModal();
    showAuthScreen("ingreso");
    notify(prev ? `Sesión cerrada (${prev.name}).` : "Sesión cerrada.");
  });

  $("#sidebar-brand").addEventListener("click", (e) => {
    e.preventDefault();
    navigatePortal("inicio");
  });

  // Registro
  $("#form-registro").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#err-registro");
    err.hidden = true;
    const nombre = $("#reg-nombre").value.trim();
    const direccion = $("#reg-direccion").value.trim();
    const telefono = $("#reg-telefono").value.trim();
    const correo = $("#reg-correo").value.trim();
    const clave = $("#reg-clave").value;
    const terminos = $("#reg-terminos").checked;

    if (!nombre || !direccion || !correo) {
      err.textContent = "Completa todos los campos obligatorios del comercio.";
      err.hidden = false;
      return;
    }
    if (!/^\d{9}$/.test(telefono)) {
      err.textContent = "El teléfono móvil debe tener exactamente 9 dígitos, sin espacios.";
      err.hidden = false;
      return;
    }
    if (clave.length < 8) {
      err.textContent = "La contraseña debe tener al menos 8 caracteres.";
      err.hidden = false;
      return;
    }
    if (!terminos) {
      err.textContent = "Debes aceptar los términos y condiciones de Refill & Go.";
      err.hidden = false;
      return;
    }

    $("#verif-email").textContent = correo;
    $("#pend-comercio").textContent = nombre;
    ui.otpSeconds = 582;
    notify(`Código de verificación enviado a ${correo}`);
    showAuthScreen("verificacion");
  });

  // OTP inputs auto-advance
  const otpInputs = $$("#otp-group input");
  otpInputs.forEach((inp, idx) => {
    inp.addEventListener("input", () => {
      inp.value = inp.value.replace(/\D/g, "").slice(0, 1);
      if (inp.value && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
    });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !inp.value && idx > 0) otpInputs[idx - 1].focus();
    });
  });

  function startOtpTimer() {
    stopOtpTimer();
    const renderTimer = () => {
      const m = Math.floor(ui.otpSeconds / 60);
      const s = ui.otpSeconds % 60;
      const el = $("#otp-timer");
      if (el) el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    };
    renderTimer();
    ui.otpInterval = setInterval(() => {
      if (ui.otpSeconds > 0) ui.otpSeconds--;
      renderTimer();
    }, 1000);
  }

  function stopOtpTimer() {
    if (ui.otpInterval) {
      clearInterval(ui.otpInterval);
      ui.otpInterval = null;
    }
  }

  $("#btn-reenviar-otp").addEventListener("click", () => {
    ui.otpSeconds = 600;
    startOtpTimer();
    notify("Nuevo código de 6 dígitos enviado a tu correo.");
  });

  $("#form-verificacion").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = otpInputs.map((i) => i.value.trim()).join("");
    const err = $("#err-verificacion");
    err.hidden = true;
    if (code.length !== 6) {
      err.textContent = "Ingresa los 6 dígitos del código de verificación.";
      err.hidden = false;
      return;
    }
    showAuthScreen("pendiente");
  });

  // Recuperar contraseña
  $("#form-recuperar").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#rec-email").value.trim().toLowerCase();
    const err = $("#err-recuperar");
    err.hidden = true;
    const found = state.staff.find((s) => s.email.toLowerCase() === email);
    if (!found) {
      err.textContent = "No encontramos una cuenta activa con ese correo en Café Brote.";
      err.hidden = false;
      return;
    }
    ui.recoveryEmail = found.email;
    $("#rec-target-email").textContent = found.email;
    showAuthScreen("nueva-clave");
  });

  $("#form-nueva-clave").addEventListener("submit", (e) => {
    e.preventDefault();
    const p1 = $("#new-pass-1").value;
    const p2 = $("#new-pass-2").value;
    const err = $("#err-nueva-clave");
    err.hidden = true;
    if (p1.length < 6) {
      err.textContent = "La nueva contraseña debe tener al menos 6 caracteres.";
      err.hidden = false;
      return;
    }
    if (p1 !== p2) {
      err.textContent = "Las contraseñas no coinciden.";
      err.hidden = false;
      return;
    }
    const found = state.staff.find((s) => s.email === ui.recoveryEmail);
    if (found) {
      found.password = p1;
      saveState();
    }
    $("#new-pass-1").value = "";
    $("#new-pass-2").value = "";
    notify("Contraseña actualizada. Ya puedes iniciar sesión.");
    showAuthScreen("ingreso");
  });

  // Botón de ayuda en landing
  $("#btn-landing-help").addEventListener("click", () => {
    openModal(`
      <div class="modal-head">
        <div>
          <span class="eyebrow">CENTRO DE AYUDA</span>
          <h2>¿Necesitas ayuda con Refill &amp; Go?</h2>
        </div>
        <button class="close-x" type="button" data-close-modal>×</button>
      </div>
      <p class="lead">Atención para comercios aliados en Lima, de lunes a sábado de 08:00 a 20:00 h.</p>
      <div class="kv-list">
        <div class="kv-row"><span>WhatsApp soporte logístico</span><b>+51 999 410 220</b></div>
        <div class="kv-row"><span>Correo aliados</span><b>aliados@refillandgo.pe</b></div>
        <div class="kv-row"><span>Reposiciones urgentes</span><b>Desde la pestaña Reposición</b></div>
      </div>
      <div class="modal-actions">
        <button class="btn ghost sm" type="button" id="btn-reset-demo">Restaurar datos de prueba</button>
        <button class="btn primary sm" type="button" data-close-modal>Entendido</button>
      </div>
    `);
  });

  // ============================================================
  // RENDERIZADO PRINCIPAL DEL PORTAL
  // ============================================================
  function renderPortalView() {
    const view = $("#portal-view");
    switch (ui.portalView) {
      case "inicio":
        view.innerHTML = viewInicio();
        break;
      case "caja":
        view.innerHTML = viewCaja();
        break;
      case "inventario":
        view.innerHTML = viewInventario();
        break;
      case "reporte-envase":
        view.innerHTML = viewReporteEnvase();
        break;
      case "reposicion":
        view.innerHTML = viewReposicion();
        break;
      case "clientes":
        view.innerHTML = viewClientes();
        break;
      case "historial":
        view.innerHTML = viewHistorial();
        break;
      case "promociones":
        view.innerHTML = viewPromociones();
        break;
      case "promocion-nueva":
        view.innerHTML = viewPromocionNueva();
        break;
      case "impacto":
        view.innerHTML = viewImpacto();
        break;
      case "personal":
        view.innerHTML = viewPersonal();
        break;
      case "personal-nuevo":
        view.innerHTML = viewPersonalNuevo();
        break;
      case "personal-detalle":
        view.innerHTML = viewPersonalDetalle();
        break;
      case "perfil":
        view.innerHTML = viewPerfil();
        break;
      case "perfil-editar":
        view.innerHTML = viewPerfilEditar();
        break;
      default:
        view.innerHTML = viewInicio();
    }
  }

  // ------------------------------------------------------------
  // 01. INICIO (Mockup pág. 18)
  // ------------------------------------------------------------
  function viewInicio() {
    const user = getCurrentUser();
    const firstName = user.name.split(" ")[0];
    const canInv = canAccess("inventario", user);
    const canRepo = canAccess("reposicion", user);
    const quickCount = 1 + (canInv ? 1 : 0) + (canRepo ? 1 : 0);

    return `
      <div class="breadcrumb">Portal de aliados / Inicio</div>
      <div class="section-heading">
        <div>
          <h1>Hola, ${esc(firstName)}. Hoy eliges reutilizar.</h1>
          <p class="lead">Así va el ciclo en ${esc(state.commerce.name)} · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
        </div>
        <div class="section-heading-actions">
          <span class="status">${esc(state.commerce.status)}</span>
        </div>
      </div>

      <div class="stats cols-4">
        <article class="stat">
          <span>Envases entregados hoy</span>
          <strong>${state.stock.entregadosHoy}</strong>
          <small>${state.stock.entregadosHoy} envases iniciaron un nuevo ciclo</small>
        </article>
        <article class="stat">
          <span>Envases devueltos hoy</span>
          <strong>${state.stock.devueltosHoy}</strong>
          <small>Listos para el próximo recojo</small>
        </article>
        <article class="stat mint">
          <span>Limpios disponibles en barra</span>
          <strong>${state.stock.limpios}</strong>
          <small>Disponibles para entregar</small>
        </article>
        <article class="stat">
          <span>Pendientes de recojo</span>
          <strong>${state.stock.pendientesRecojo}</strong>
          <small>Las devoluciones no se suman al stock limpio hasta la reposición.</small>
        </article>
      </div>

      <h2>Todo lo que necesitas, a un paso</h2>
      <div class="quick-grid cols-${quickCount}">
        <article>
          <img src="../assets/icons/a5f04.svg" alt="" onerror="this.style.display='none'" />
          <h3>Validar QR</h3>
          <p>Entrega, devolución o cupón.</p>
          <button class="btn primary" type="button" data-portal-nav="caja">Validar QR</button>
        </article>
        ${
          canInv
            ? `
        <article>
          <img src="../assets/icons/7b985.svg" alt="" onerror="this.style.display='none'" />
          <h3>Ver inventario</h3>
          <p>Consulta limpios y pendientes.</p>
          <button class="btn secondary" type="button" data-portal-nav="inventario">Ver inventario</button>
        </article>`
            : ""
        }
        ${
          canRepo
            ? `
        <article>
          <img src="../assets/icons/65982.svg" alt="" onerror="this.style.display='none'" />
          <h3>Solicitar reposición</h3>
          <p>Coordina recojo y nuevos envases.</p>
          <button class="btn secondary" type="button" data-portal-nav="reposicion">Solicitar reposición</button>
        </article>`
            : ""
        }
      </div>

      <div class="impact-banner">
        <div>
          <h2>Tu comida para llevar. Sin dejar huella.</h2>
          <p>Un escaneo y una confirmación. Sin depósito, sin formularios adicionales.</p>
        </div>
        <img src="../assets/images/a2a71.png" alt="Envases retornables" onerror="this.style.display='none'" />
      </div>
    `;
  }

  // ------------------------------------------------------------
  // 02. CAJA (Mockups págs. 19, 20, 41, 42, 43, 44)
  // ------------------------------------------------------------
  function viewCaja() {
    const tab = ui.cajaTab;
    const tabsHtml = `
      <div class="operation-tabs">
        <button class="operation-tab ${tab === "entrega" ? "active" : ""}" type="button" data-caja-tab="entrega">Entregar envase</button>
        <button class="operation-tab ${tab === "devolucion" ? "active" : ""}" type="button" data-caja-tab="devolucion">Recibir devolución</button>
        <button class="operation-tab ${tab === "cupon" ? "active" : ""}" type="button" data-caja-tab="cupon">Validar cupón</button>
      </div>
    `;

    // Si hay resultado reciente, mostrar pantalla de confirmación exacta a los mockups
    if (ui.cajaResult) {
      const r = ui.cajaResult;
      if (r.type === "entrega") {
        return `
          <div class="breadcrumb">Portal de aliados / Caja</div>
          <div class="section-heading">
            <div>
              <h1>Caja</h1>
              <p class="lead">Lee el QR y confirma. Una sola operación, sin garantía ni pasos adicionales.</p>
            </div>
          </div>
          ${tabsHtml}
          <div class="success-layout">
            <div>
              <div class="success-card">
                <span class="success-icon">✓</span>
                <h2>¡Listo para llevar!</h2>
                <p>${esc(r.code)} · 1 envase limpio descontado</p>
                <span class="status">Entrega confirmada</span>
              </div>
              <p class="caption">Un QR y una confirmación · Sin cobro de garantía.</p>
            </div>
            <aside class="receipt">
              <h2>Registro completado</h2>
              <span class="pill">Registrado</span>
              <h3>${esc(r.code)}</h3>
              <p>Bowl circular · 750 ml</p>
              <div class="mint-note">
                <b>Stock actualizado: ${r.newLimpios} limpios</b>
                <span>Disponibles en barra: ${r.prevLimpios} → ${r.newLimpios}.</span>
              </div>
              <div class="receipt-meta">${esc(r.timestamp)} · ${esc(r.worker)}</div>
              <button class="btn primary" type="button" data-caja-reset>Nueva operación</button>
              <div class="caja-stock-summary">
                <span>Limpios disponibles: <b>${state.stock.limpios}</b></span>
                <span>Pendientes de recojo: <b>${state.stock.pendientesRecojo}</b></span>
              </div>
            </aside>
          </div>
        `;
      }

      if (r.type === "devolucion") {
        return `
          <div class="breadcrumb">Portal de aliados / Caja</div>
          <div class="section-heading">
            <div>
              <h1>Caja</h1>
              <p class="lead">Lee el QR y confirma. Una sola operación, sin garantía ni pasos adicionales.</p>
            </div>
          </div>
          ${tabsHtml}
          <div class="success-layout">
            <div>
              <div class="success-card">
                <span class="success-icon">✓</span>
                <h2>Devolución registrada</h2>
                <p>${esc(r.code)} · Pendiente de recojo</p>
                <span class="status">Pendiente de recojo</span>
              </div>
              <p class="caption">Un QR y una confirmación · Sin cobro de garantía.</p>
            </div>
            <aside class="receipt">
              <h2>Registro completado</h2>
              <span class="pill">Registrado</span>
              <h3>${esc(r.code)}</h3>
              <p>Bowl circular · 750 ml</p>
              <div class="mint-note">
                <b>Queda pendiente de recojo</b>
                <span>Pendientes: ${r.prevPend} → ${r.newPend}. No se suma al stock limpio.</span>
              </div>
              <div class="receipt-meta">${esc(r.timestamp)} · ${esc(r.worker)}</div>
              <button class="btn primary" type="button" data-caja-reset>Nueva operación</button>
              <div class="caja-stock-summary">
                <span>Limpios disponibles: <b>${state.stock.limpios}</b></span>
                <span>Pendientes de recojo: <b>${state.stock.pendientesRecojo}</b></span>
              </div>
            </aside>
          </div>
        `;
      }

      if (r.type === "cupon") {
        return `
          <div class="breadcrumb">Portal de aliados / Caja</div>
          <div class="section-heading">
            <div>
              <h1>Caja</h1>
              <p class="lead">Lee el QR y confirma. Una sola operación, sin garantía ni pasos adicionales.</p>
            </div>
          </div>
          ${tabsHtml}
          <div class="success-layout">
            <div>
              <div class="success-card">
                <span class="success-icon">✓</span>
                <h2>Cupón utilizado</h2>
                <p>${esc(r.titulo)} · Beneficio aplicado</p>
                <span class="status">Utilizado</span>
              </div>
              <p class="caption">También puedes ingresar el código alfanumérico del cupón.</p>
            </div>
            <aside class="receipt">
              <h2>Registro completado</h2>
              <div class="promo-applied-box">
                <span class="eyebrow">PROMOCIÓN · ${esc(r.titulo.toUpperCase())}</span>
                <strong>${esc(r.beneficio)}</strong>
                <small>${r.puntos} eco-puntos · ${esc(state.commerce.name)}</small>
              </div>
              <div class="mint-note">
                <b>Estado: Utilizado</b>
                <span>El cupón no puede volver a utilizarse.</span>
              </div>
              <div class="receipt-meta">${esc(r.timestamp)} · ${esc(r.worker)}</div>
              <button class="btn primary" type="button" data-caja-reset>Nueva operación</button>
            </aside>
          </div>
        `;
      }
    }

    // Vista de escaneo / ingreso manual
    const isCupon = tab === "cupon";
    const isDevolucion = tab === "devolucion";
    const defaultVal = isCupon
      ? (state.cupones.find((c) => c.estado === "Disponible")?.code || "BROTE8A2")
      : isDevolucion
      ? (state.custodia[0]?.code || "RG-2048")
      : "RG-2048";

    const availableCoupons = state.cupones.filter((c) => c.estado === "Disponible");

    return `
      <div class="breadcrumb">Portal de aliados / Caja</div>
      <div class="section-heading">
        <div>
          <h1>Caja</h1>
          <p class="lead">Lee el QR y confirma. Una sola operación, sin garantía ni pasos adicionales.</p>
        </div>
      </div>

      ${tabsHtml}

      <div class="scan-layout">
        <div>
          <div class="camera" id="caja-camera-sim" title="Haz clic para simular lectura de código QR">
            <span class="camera-state">Cámara activa</span>
            <div class="scan-frame">
              <img class="scan-guide" src="../assets/icons/e094b.svg" alt="Guía de escaneo" onerror="this.style.display='none'" />
              <div class="qr-card">
                <img src="../assets/icons/d7ac9.svg" alt="Código QR de muestra" onerror="this.style.display='none'" />
                <small>Refill &amp; Go</small>
              </div>
            </div>
            <div class="camera-foot">
              <b>${isCupon ? "Acerca el QR del cupón a la cámara" : "Acerca el QR del envase a la cámara"}</b>
              <span class="badge">Clic para escanear</span>
            </div>
          </div>
          <p class="caption">
            ${
              isCupon
                ? "También puedes ingresar el código alfanumérico del cupón."
                : "Un QR y una confirmación · Sin cobro de garantía."
            }
          </p>
        </div>

        <form class="manual-card" id="form-caja-manual" novalidate>
          <h2>Ingreso manual</h2>
          <label>
            ${isCupon ? "Código del cupón" : "Código del envase"}
            <input id="caja-code-input" value="${esc(defaultVal)}" placeholder="${isCupon ? "Ej. BROTE8A2" : "Ej. RG-2048"}" required />
            <small class="field-hint">${isCupon ? "Letras y números" : "Formato: RG-2048"}</small>
          </label>
          <p class="form-error" id="err-caja" hidden></p>
          <button class="btn primary" type="submit">✓ Confirmar</button>
          <p>
            ${
              isCupon
                ? "El beneficio se aplica al confirmar, sin una pantalla de revisión."
                : isDevolucion
                ? "Al confirmar, el envase queda pendiente de recojo."
                : "Al confirmar, se descuenta 1 envase del stock limpio."
            }
          </p>
          ${
            isCupon && availableCoupons.length
              ? `<div>
                  <small class="field-hint">Cupones vigentes para probar:</small>
                  <div class="chip-row" style="margin-top:6px;">
                    ${availableCoupons
                      .map((c) => `<button type="button" class="chip" data-fill-caja="${esc(c.code)}">${esc(c.code)}</button>`)
                      .join("")}
                  </div>
                </div>`
              : ""
          }
          ${
            !isCupon
              ? `<div class="caja-stock-summary">
                  <span>Limpios disponibles: <b>${state.stock.limpios}</b></span>
                  <span>Pendientes de recojo: <b>${state.stock.pendientesRecojo}</b></span>
                </div>`
              : ""
          }
        </form>
      </div>
    `;
  }

  function processCajaOperation(codeRaw, registro = "Ingreso manual") {
    const code = codeRaw.trim().toUpperCase();
    const err = $("#err-caja");
    if (err) err.hidden = true;
    const user = getCurrentUser();
    const timeStr = nowTimeStr();
    const stamp = `8 oct. 2026 · ${timeStr}`;

    if (!code) {
      if (err) {
        err.textContent = "Ingresa un código válido antes de confirmar.";
        err.hidden = false;
      }
      return;
    }

    if (ui.cajaTab === "entrega") {
      if (!/^RG-\d{3,6}$/.test(code)) {
        if (err) {
          err.textContent = "Formato inválido. Usa el formato RG-2048 o RG-004512.";
          err.hidden = false;
        }
        return;
      }
      if (state.stock.limpios <= 0) {
        if (err) {
          err.textContent = "No hay envases limpios disponibles en barra. Solicita una reposición.";
          err.hidden = false;
        }
        return;
      }
      if (state.custodia.some((c) => c.code === code)) {
        if (err) {
          err.textContent = `El envase ${code} ya figura en custodia de un cliente.`;
          err.hidden = false;
        }
        return;
      }

      const prevLimpios = state.stock.limpios;
      state.stock.limpios -= 1;
      state.stock.entregadosHoy += 1;
      state.ahorro.envasesMes += 1;
      state.custodia.unshift({
        code,
        fecha: `8 oct · ${timeStr}`,
        dias: 0,
        entregadoPor: user.name,
        modelo: "Bowl circular · 750 ml",
      });
      state.historial.unshift({
        id: `MOV-${Date.now().toString().slice(-4)}`,
        fecha: `8 oct · ${timeStr}`,
        hora: timeStr,
        rango: "hoy",
        tipo: "Entrega",
        code,
        responsable: user.name,
        registro,
      });
      user.movHoy = (user.movHoy || 0) + 1;
      saveState();

      ui.cajaResult = {
        type: "entrega",
        code,
        prevLimpios,
        newLimpios: state.stock.limpios,
        timestamp: stamp,
        worker: user.name,
      };
      notify(`Entrega de ${code} confirmada.`);
      renderPortalView();
      return;
    }

    if (ui.cajaTab === "devolucion") {
      if (!/^RG-\d{3,6}$/.test(code)) {
        if (err) {
          err.textContent = "Formato inválido. Usa el formato RG-2048 o RG-004512.";
          err.hidden = false;
        }
        return;
      }
      const prevPend = state.stock.pendientesRecojo;
      state.stock.pendientesRecojo += 1;
      state.stock.devueltosHoy += 1;
      state.custodia = state.custodia.filter((c) => c.code !== code);
      state.pendientesList.unshift({
        code,
        recibido: `Hoy · ${timeStr}`,
        estado: "Pendiente de recojo",
      });
      state.historial.unshift({
        id: `MOV-${Date.now().toString().slice(-4)}`,
        fecha: `8 oct · ${timeStr}`,
        hora: timeStr,
        rango: "hoy",
        tipo: "Devolución",
        code,
        responsable: user.name,
        registro,
      });
      user.movHoy = (user.movHoy || 0) + 1;
      saveState();

      ui.cajaResult = {
        type: "devolucion",
        code,
        prevPend,
        newPend: state.stock.pendientesRecojo,
        timestamp: stamp,
        worker: user.name,
      };
      notify(`Devolución de ${code} registrada.`);
      renderPortalView();
      return;
    }

    if (ui.cajaTab === "cupon") {
      const coupon = state.cupones.find((c) => c.code.toUpperCase() === code);
      if (!coupon) {
        if (err) {
          err.textContent = `No encontramos el cupón "${code}". Verifica el código alfanumérico.`;
          err.hidden = false;
        }
        return;
      }
      if (coupon.estado === "Utilizado") {
        if (err) {
          err.textContent = `El cupón ${code} ya fue utilizado y no puede volver a aplicarse.`;
          err.hidden = false;
        }
        return;
      }
      coupon.estado = "Utilizado";
      const promo = state.promociones.find((p) => p.id === coupon.promoId);
      if (promo) {
        promo.canjes += 1;
        promo.utilizados += 1;
      }
      saveState();

      ui.cajaResult = {
        type: "cupon",
        code: coupon.code,
        titulo: coupon.titulo,
        beneficio: coupon.beneficio,
        puntos: coupon.puntos,
        timestamp: stamp,
        worker: user.name,
      };
      notify(`Cupón ${coupon.code} aplicado.`);
      renderPortalView();
    }
  }

  // ------------------------------------------------------------
  // 03. INVENTARIO (Mockup pág. 26)
  // ------------------------------------------------------------
  function viewInventario() {
    const user = getCurrentUser();
    const firstName = user.name.split(" ")[0];
    const vencidosCount = state.custodia.filter((c) => c.dias > 7).length;
    const pct = Math.min(100, Math.round((state.stock.limpios / state.stock.maxCapacity) * 100));
    const alertPct = Math.round((state.stock.alertThreshold / state.stock.maxCapacity) * 100);
    const isLow = state.stock.limpios <= state.stock.alertThreshold;
    const shownPend = state.pendientesList.slice(0, 6);

    return `
      <div class="breadcrumb">Portal de aliados / Inventario</div>
      <div class="section-heading">
        <div>
          <h1>Así está tu barra, ${esc(firstName)}.</h1>
          <p class="lead">Envases limpios, pendientes de recojo y custodia · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
        </div>
        <span class="status">${esc(state.commerce.status)}</span>
      </div>

      <div class="stats">
        <article class="stat mint">
          <span>Limpios disponibles en barra</span>
          <strong>${state.stock.limpios}</strong>
          <small>Disponibles para entregar</small>
        </article>
        <article class="stat">
          <span>Pendientes de recojo</span>
          <strong>${state.stock.pendientesRecojo}</strong>
          <small>Esperan al servicio logístico</small>
        </article>
        <article class="stat">
          <span>En custodia de clientes</span>
          <strong>${state.custodia.length}</strong>
          <small>
            ${
              vencidosCount > 0
                ? `${vencidosCount} superan el plazo. <button class="link-btn" type="button" data-go-custodia-vencidos>Ver detalle</button>`
                : `Todos dentro del plazo. <button class="link-btn" type="button" data-portal-nav="clientes">Ver detalle</button>`
            }
          </small>
        </article>
      </div>

      <section class="card" style="margin-bottom:22px;">
        <div class="card-head">
          <div>
            <h2>Nivel de stock en barra</h2>
            <p class="lead">${
              isLow
                ? "Stock bajo: te recomendamos solicitar reposición pronto para no interrumpir el servicio."
                : "Tienes envases para seguir atendiendo · Te avisamos cuando queden 10 o menos envases limpios."
            }</p>
          </div>
          <span class="badge ${isLow ? "warning" : ""}">${isLow ? "⚠ Stock bajo" : `${state.stock.limpios} / ${state.stock.maxCapacity} limpios`}</span>
        </div>
        <div class="stock-meter">
          <div class="stock-meter-fill ${isLow ? "low" : ""}" style="width:${pct}%"></div>
          <div class="stock-meter-marker" style="left:${alertPct}%" title="Alerta 10"></div>
        </div>
        <div class="stock-scale">
          <span>0</span>
          <span>Alerta ${state.stock.alertThreshold}</span>
          <span>${state.stock.maxCapacity}</span>
        </div>
      </section>

      <section class="card" style="margin-bottom:22px;">
        <div class="card-head">
          <div>
            <h2>Pendientes de recojo</h2>
            <p class="lead">Devoluciones que aún no se suman al stock limpio.</p>
          </div>
          <span class="badge neutral">${state.stock.pendientesRecojo} envases</span>
        </div>
        ${
          shownPend.length === 0
            ? `<p class="lead">No hay envases pendientes de recojo en este momento.</p>`
            : `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Código del envase</th>
                    <th>Recibido</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  ${shownPend
                    .map(
                      (p) => `
                    <tr>
                      <td><strong>${esc(p.code)}</strong></td>
                      <td>${esc(p.recibido)}</td>
                      <td><span class="badge warning">${esc(p.estado)}</span></td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <div class="table-footer">
              <span>Mostrando ${shownPend.length} de ${state.stock.pendientesRecojo}</span>
              ${
                canAccess("historial")
                  ? `<button class="link-btn" type="button" data-portal-nav="historial">Ver historial →</button>`
                  : ""
              }
            </div>`
        }
      </section>

      <h2>Todo lo que necesitas, a un paso</h2>
      <div class="quick-grid cols-2">
        <article>
          <img src="../assets/icons/65982.svg" alt="" onerror="this.style.display='none'" />
          <h3>Solicitar reposición</h3>
          <p>Coordina recojo y nuevos envases.</p>
          <button class="btn primary" type="button" data-portal-nav="reposicion">Solicitar reposición</button>
        </article>
        <article>
          <img src="../assets/icons/7b985.svg" alt="" onerror="this.style.display='none'" />
          <h3>Reportar envase</h3>
          <p>Rajado, con falla de cierre o sucio.</p>
          <button class="btn secondary" type="button" data-portal-nav="reporte-envase">Reportar envase</button>
        </article>
      </div>
    `;
  }

  // ------------------------------------------------------------
  // 04. REPORTAR ENVASE DAÑADO O SUCIO (Mockups págs. 21, 22, 23)
  // ------------------------------------------------------------
  function viewReporteEnvase() {
    const t = ui.reporteTicket;
    return `
      <div class="breadcrumb">Portal de aliados / Inventario / Reportar envase</div>
      <div class="section-heading">
        <div>
          <h1>Reportar envase dañado o sucio</h1>
          <p class="lead">Cuéntanos qué ocurrió y adjunta una foto como evidencia.</p>
        </div>
        <button class="btn ghost sm" type="button" data-portal-nav="inventario">← Volver al inventario</button>
      </div>

      ${
        t
          ? `
        <div class="alert-banner success">
          <div>
            <b>✓ Reporte enviado · Ticket ${esc(t.id)}</b>
            <div>Refill &amp; Go recibió la evidencia. Conserva el envase separado del stock limpio.</div>
          </div>
          <button class="btn secondary sm" type="button" id="btn-nuevo-reporte">Nuevo reporte</button>
        </div>`
          : ""
      }

      <div class="grid-asymmetric">
        <form class="card" id="form-reporte-envase" novalidate style="display:flex;flex-direction:column;gap:16px;">
          <h2>Detalle del reporte</h2>

          <label>
            Tipo de incidencia *
            <select id="rep-tipo" ${t ? "disabled" : ""}>
              <option value="">Selecciona un tipo</option>
              <option value="Envase rajado" ${t?.tipo === "Envase rajado" ? "selected" : ""}>Envase rajado</option>
              <option value="Falla de cierre" ${t?.tipo === "Falla de cierre" ? "selected" : ""}>Falla de cierre</option>
              <option value="Suciedad" ${t?.tipo === "Suciedad" ? "selected" : ""}>Suciedad</option>
            </select>
            <div class="chip-row" style="margin-top:4px;">
              ${["Envase rajado", "Falla de cierre", "Suciedad"]
                .map(
                  (opt) =>
                    `<button type="button" class="chip ${t?.tipo === opt ? "soft-active" : ""}" data-rep-chip="${opt}" ${t ? "disabled" : ""}>${opt}</button>`
                )
                .join("")}
            </div>
            <span class="inline-error" id="err-rep-tipo" hidden>Selecciona un tipo de incidencia.</span>
          </label>

          <label>
            Código del envase (opcional)
            <input id="rep-codigo" placeholder="Ej. RG-004512" value="${esc(t?.codigo || "")}" ${t ? "disabled" : ""} />
          </label>

          <div>
            <label style="margin-bottom:6px;">Foto de evidencia *</label>
            <label class="upload-box ${ui.reportePhotoName ? "has-file" : ""}" for="rep-foto-input">
              <input id="rep-foto-input" type="file" accept="image/jpeg,image/png" hidden ${t ? "disabled" : ""} />
              ${
                ui.reportePhotoName
                  ? `
                  <strong>✓ ${esc(ui.reportePhotoName)}</strong>
                  <small class="field-hint">${esc(ui.reportePhotoSize)} · Foto adjunta</small>
                  ${ui.reportePhotoDataUrl ? `<img class="upload-preview" src="${ui.reportePhotoDataUrl}" alt="Evidencia" />` : ""}`
                  : `
                  <strong>↑ Adjuntar foto</strong>
                  <small class="field-hint">JPG o PNG · Máximo 10 MB</small>`
              }
            </label>
            ${
              !t
                ? `<div style="margin-top:8px;">
                    <button type="button" class="link-btn" id="btn-sample-photo">Usar foto de muestra (envase-rajado.jpg · 1.8 MB)</button>
                  </div>`
                : ""
            }
            <span class="inline-error" id="err-rep-foto" hidden>Adjunta una foto para enviar el reporte.</span>
          </div>

          <button class="btn primary" type="submit" ${t ? "disabled" : ""}>
            ${t ? "✓ Reporte enviado" : "✓ Enviar reporte"}
          </button>
        </form>

        <div style="display:flex;flex-direction:column;gap:18px;">
          ${
            t
              ? `
            <aside class="card" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;background:var(--mint-soft);border-color:#cdebd9;">
              <span class="eyebrow">TICKET GENERADO</span>
              <span class="success-icon">✓</span>
              <h2 style="font-size:28px;margin:0;">${esc(t.id)}</h2>
              <span class="pill">Reporte recibido</span>
              <p class="lead">${esc(t.tipo)} · ${esc(t.fecha)}. La revisión queda a cargo de Refill &amp; Go.</p>
              <button class="btn primary" type="button" data-portal-nav="inventario" style="width:100%;">Volver al inventario</button>
            </aside>`
              : `
            <aside class="card">
              <h3>Mantengamos el ciclo seguro</h3>
              <p class="lead">No entregues envases rajados, con falla de cierre o suciedad. Separa el envase y envía la evidencia para su revisión.</p>
            </aside>
            <aside class="card" style="background:var(--mint-soft);border-color:#cdebd9;">
              <h3>La foto nos ayuda a validar la incidencia</h3>
              <p class="lead">El tipo de incidencia y la evidencia son obligatorios.</p>
            </aside>`
          }

          ${
            state.tickets.length
              ? `
            <aside class="card">
              <h3>Reportes recientes</h3>
              <div class="kv-list" style="margin-bottom:0;">
                ${state.tickets
                  .slice(0, 4)
                  .map(
                    (tk) => `
                  <div class="kv-row">
                    <span><b>${esc(tk.id)}</b> · ${esc(tk.tipo)}</span>
                    <span class="badge">Recibido</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </aside>`
              : ""
          }
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------
  // 05. REPOSICIÓN (Mockups págs. 27, 28, 29, 30)
  // ------------------------------------------------------------
  function viewReposicion() {
    const activeSol = state.reposiciones.find((r) => r.estado !== "Completada" && r.estado !== "Cancelada");
    const steps = ["Solicitada", "Programada", "En camino", "Completada"];
    const activeIdx = activeSol ? steps.indexOf(activeSol.estado) : -1;

    return `
      <div class="breadcrumb">Portal de aliados / Reposición</div>
      <div class="section-heading">
        <div>
          <h1>Pide reposición, sin lavar nada.</h1>
          <p class="lead">Recogemos los envases devueltos y te traemos envases limpios · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
        </div>
        <span class="status">${esc(state.commerce.status)}</span>
      </div>

      <div class="grid-asymmetric">
        <form class="card" id="form-reposicion" style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <h2>Nueva solicitud</h2>
            <p class="lead">Indica cuántos envases limpios necesitas.</p>
          </div>

          <div class="mint-note">
            <b>${state.stock.pendientesRecojo} envases pendientes de recojo</b>
            <span>Los llevamos en la misma visita.</span>
          </div>

          <label>
            Envases limpios a reponer
            <div class="qty-stepper">
              <button type="button" id="repo-minus" aria-label="Disminuir">−</button>
              <input id="repo-qty" type="number" min="10" max="200" step="5" value="${ui.repoQty}" required />
              <button type="button" id="repo-plus" aria-label="Aumentar">+</button>
            </div>
            <div class="chip-row" style="margin-top:6px;">
              ${[20, 40, 60]
                .map((n) => `<button type="button" class="chip ${ui.repoQty === n ? "soft-active" : ""}" data-repo-qty="${n}">${n}</button>`)
                .join("")}
            </div>
          </label>

          <label>
            Ventana de entrega
            <select id="repo-ventana">
              ${[
                "Mañana, vie 9 oct · 09:00–12:00",
                "Mañana, vie 9 oct · 14:00–17:00",
                "Sáb 10 oct · 09:00–12:00",
                "Lun 12 oct · 09:00–12:00",
              ]
                .map((v) => `<option value="${v}" ${ui.repoVentana === v ? "selected" : ""}>${v}</option>`)
                .join("")}
            </select>
          </label>

          <label>
            Nota para el servicio logístico (opcional)
            <input id="repo-nota" placeholder="Ej. Tocar el timbre de la entrada lateral." value="${esc(ui.repoNota)}" />
          </label>

          <div class="projection-box">
            <div>
              <small class="field-hint">Tu barra quedará con</small>
              <div><strong id="repo-projection">${state.stock.limpios + ui.repoQty} envases limpios</strong></div>
            </div>
            <button class="btn primary" type="submit">Enviar solicitud</button>
          </div>
        </form>

        <div style="display:flex;flex-direction:column;gap:18px;">
          <article class="stat mint" style="min-height:130px;">
            <span>Limpios disponibles en barra</span>
            <strong>${state.stock.limpios}</strong>
            <small>Las devoluciones no se suman al stock limpio hasta la reposición.</small>
          </article>

          <section class="card">
            <div class="card-head">
              <h3>Solicitud en curso</h3>
              ${
                activeSol
                  ? `<span class="badge ${activeSol.estado === "En camino" ? "info" : activeSol.estado === "Solicitada" ? "warning" : ""}">${esc(activeSol.estado)}</span>`
                  : `<span class="badge neutral">Sin activas</span>`
              }
            </div>
            ${
              activeSol
                ? `
              <p class="lead"><strong>${esc(activeSol.id)}</strong> · ${activeSol.reposicion} envases · ${esc(activeSol.ventana)}</p>
              <div class="progress-steps">
                ${steps
                  .map((st, idx) => {
                    const cls = idx < activeIdx ? "done" : idx === activeIdx ? "current" : "";
                    return `<div class="progress-step ${cls}"><div class="progress-step-dot"></div><span>${st}</span></div>`;
                  })
                  .join("")}
              </div>
              <p class="field-hint">Puedes cancelarla mientras esté en estado Solicitada o Programada.</p>
              ${
                activeSol.estado === "Solicitada" || activeSol.estado === "Programada"
                  ? `<button class="link-btn" type="button" data-advance-sol="${esc(activeSol.id)}" style="margin-top:8px;">Simular avance de estado →</button>`
                  : ""
              }`
                : `<p class="lead">Todas tus solicitudes están completadas. Crea una nueva a la izquierda cuando necesites.</p>`
            }
          </section>
        </div>
      </div>

      <section class="card">
        <div class="card-head">
          <div>
            <h2>Mis solicitudes</h2>
            <p class="lead">Te avisamos en el portal y por correo cada vez que cambie el estado.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Solicitud</th>
                <th>Reposición</th>
                <th>Recojo</th>
                <th>Ventana estimada</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              ${state.reposiciones
                .map((r) => {
                  const badgeCls =
                    r.estado === "Completada"
                      ? ""
                      : r.estado === "En camino"
                      ? "info"
                      : r.estado === "Cancelada"
                      ? "neutral"
                      : "warning";
                  let actionHtml = "—";
                  if (r.estado === "Solicitada" || r.estado === "Programada") {
                    actionHtml = `<button class="link-btn danger-text" type="button" data-cancel-sol="${esc(r.id)}">Cancelar</button>`;
                  } else if (r.estado === "En camino") {
                    actionHtml = `<button class="btn primary sm" type="button" data-receive-sol="${esc(r.id)}">Confirmar recepción</button>`;
                  }
                  return `
                    <tr>
                      <td><strong>${esc(r.id)}</strong></td>
                      <td>${r.reposicion} envases</td>
                      <td>${r.recojo} envases</td>
                      <td>${esc(r.ventana)}</td>
                      <td><span class="badge ${badgeCls}">${esc(r.estado)}</span></td>
                      <td>${actionHtml}</td>
                    </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <div class="impact-banner" style="min-height:auto;margin-top:20px;">
        <div>
          <h3>Nosotros lavamos. Tú atiendes.</h3>
          <p>Recogemos, higienizamos y te devolvemos envases limpios. Sin lavado en tu cocina.</p>
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------
  // 06. CLIENTES Y CUSTODIA (Mockups págs. 31–37)
  // ------------------------------------------------------------
  function viewClientes() {
    const total = state.custodia.length;
    const enPlazo = state.custodia.filter((c) => c.dias < 6).length;
    const porVencer = state.custodia.filter((c) => c.dias >= 6 && c.dias <= 7).length;
    const vencidos = state.custodia.filter((c) => c.dias > 7).length;

    let list = state.custodia.slice();
    if (ui.clientesFilter === "en-plazo") list = list.filter((c) => c.dias < 6);
    if (ui.clientesFilter === "por-vencer") list = list.filter((c) => c.dias >= 6 && c.dias <= 7);
    if (ui.clientesFilter === "vencidos") list = list.filter((c) => c.dias > 7);

    const q = ui.clientesSearch.trim().toLowerCase();
    if (q) list = list.filter((c) => c.code.toLowerCase().includes(q));

    list.sort((a, b) => (ui.clientesSort === "desc" ? b.dias - a.dias : a.dias - b.dias));

    const perPage = 12;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    if (ui.clientesPage > totalPages) ui.clientesPage = totalPages;
    const start = (ui.clientesPage - 1) * perPage;
    const pageItems = list.slice(start, start + perPage);

    return `
      <div class="breadcrumb">Portal de aliados / Clientes y custodia</div>
      <div class="section-heading">
        <div>
          <h1>Tus envases, con tus clientes.</h1>
          <p class="lead">Cuántos siguen fuera y desde cuándo, sin datos personales · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
        </div>
        <span class="status">${esc(state.commerce.status)}</span>
      </div>

      <div class="stats">
        <article class="stat">
          <span>En custodia de clientes</span>
          <strong>${total}</strong>
          <small>Envases entregados y aún no devueltos</small>
        </article>
        <article class="stat">
          <span>Por vencer</span>
          <strong>${porVencer}</strong>
          <small>Vencen en las próximas 24 h</small>
        </article>
        <article class="stat">
          <span>Superan el plazo</span>
          <strong>${vencidos}</strong>
          <small>Plazo máximo de devolución: 7 días</small>
        </article>
      </div>

      <section class="card">
        <div class="card-head">
          <h2>Envases en custodia</h2>
          <select id="clientes-sort" style="width:auto;min-height:38px;">
            <option value="desc" ${ui.clientesSort === "desc" ? "selected" : ""}>Más días primero</option>
            <option value="asc" ${ui.clientesSort === "asc" ? "selected" : ""}>Más recientes primero</option>
          </select>
        </div>

        <div class="table-toolbar">
          <div class="chip-row">
            <button type="button" class="chip ${ui.clientesFilter === "todos" ? "active" : ""}" data-cust-filter="todos">Todos ${total}</button>
            <button type="button" class="chip ${ui.clientesFilter === "en-plazo" ? "active" : ""}" data-cust-filter="en-plazo">En plazo ${enPlazo}</button>
            <button type="button" class="chip ${ui.clientesFilter === "por-vencer" ? "active" : ""}" data-cust-filter="por-vencer">Por vencer ${porVencer}</button>
            <button type="button" class="chip ${ui.clientesFilter === "vencidos" ? "active" : ""}" data-cust-filter="vencidos">Vencidos ${vencidos}</button>
          </div>
          <input class="table-search" id="clientes-search" type="search" placeholder="Buscar por código del envase..." value="${esc(ui.clientesSearch)}" />
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Código del envase</th>
                <th>Fecha de entrega</th>
                <th>Días transcurridos</th>
                <th>Estado</th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              ${
                pageItems.length === 0
                  ? `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:24px;">No se encontraron envases con ese criterio.</td></tr>`
                  : pageItems
                      .map((c) => {
                        const st = getCustodiaStatus(c.dias);
                        const cls = st === "Vencido" ? "danger" : st === "Por vencer" ? "warning" : "";
                        const diasTxt = c.dias === 0 ? "Hoy" : c.dias === 1 ? "1 día" : `${c.dias} días`;
                        return `
                          <tr>
                            <td><strong>${esc(c.code)}</strong></td>
                            <td>${esc(c.fecha)}</td>
                            <td>${diasTxt}</td>
                            <td><span class="badge ${cls}">${st}</span></td>
                            <td><button class="link-btn" type="button" data-open-cust="${esc(c.code)}">Ver detalle</button></td>
                          </tr>`;
                      })
                      .join("")
              }
            </tbody>
          </table>
        </div>

        <div class="table-footer">
          <div>
            <strong>${list.length === 0 ? "0 resultados" : `Mostrando ${start + 1}-${start + pageItems.length} de ${list.length}`}</strong>
            <div class="field-hint">Por privacidad, no mostramos datos personales de tus clientes. La lista se actualiza sola cuando confirmas una devolución.</div>
          </div>
          <div class="pagination">
            <button class="btn ghost sm" type="button" data-cust-page="${ui.clientesPage - 1}" ${ui.clientesPage <= 1 ? "disabled" : ""}>Anterior</button>
            <button class="btn ghost sm" type="button" data-cust-page="${ui.clientesPage + 1}" ${ui.clientesPage >= totalPages ? "disabled" : ""}>Siguiente</button>
          </div>
        </div>
      </section>
    `;
  }

  function openCustodiaDrawer(code) {
    const item = state.custodia.find((c) => c.code === code);
    if (!item) return;
    const st = getCustodiaStatus(item.dias);
    const cls = st === "Vencido" ? "danger" : st === "Por vencer" ? "warning" : "";
    const diasTxt = item.dias === 0 ? "Hoy" : item.dias === 1 ? "1 día" : `${item.dias} días`;

    openDrawer(`
      <div class="drawer-head">
        <div>
          <span class="eyebrow">ENVASE</span>
          <h2 id="drawer-title" style="margin:4px 0 8px;font-size:26px;">${esc(item.code)}</h2>
          <span class="badge ${cls}">${st}</span>
        </div>
        <button class="close-x" type="button" data-close-drawer>×</button>
      </div>

      ${
        st === "Vencido"
          ? `<div class="alert-banner danger">
              <b>Superó el plazo por ${item.dias - 7} ${item.dias - 7 === 1 ? "día" : "días"}.</b>
              <span>Pídele al cliente que lo devuelva en cualquier comercio de la red.</span>
            </div>`
          : ""
      }

      <div class="kv-list">
        <div class="kv-row"><span>Fecha de entrega</span><b>${esc(item.fecha)}</b></div>
        <div class="kv-row"><span>Días transcurridos</span><b>${diasTxt}</b></div>
        <div class="kv-row"><span>Plazo máximo</span><b>7 días</b></div>
        <div class="kv-row"><span>Entregado por</span><b>${esc(item.entregadoPor)}</b></div>
      </div>

      <h3>Recorrido del envase</h3>
      <div class="timeline">
        <div class="timeline-item">
          <b>Entregado en tu barra</b>
          <div class="field-hint">${esc(item.fecha)}</div>
        </div>
        <div class="timeline-item">
          <b>En custodia del cliente</b>
          <div class="field-hint">${diasTxt}</div>
        </div>
        <div class="timeline-item pending">
          <b>Devolución pendiente</b>
          <div class="field-hint">Se registra al validar el QR o confirmar aquí</div>
        </div>
      </div>

      <p class="field-hint">No se muestran datos personales del cliente.</p>

      <div class="drawer-actions">
        <button class="btn ghost" type="button" data-close-drawer>Cerrar</button>
        <button class="btn primary" type="button" data-confirm-cust-return="${esc(item.code)}">Confirmar devolución</button>
      </div>
    `);
  }

  // ------------------------------------------------------------
  // 07. HISTORIAL (Mockup pág. 38) — SOLO DUEÑO
  // ------------------------------------------------------------
  function getFilteredHistorial() {
    return state.historial.filter((m) => {
      if (ui.historialRango === "hoy" && m.rango !== "hoy") return false;
      if (ui.historialRango === "7dias" && m.rango === "mes") return false;
      if (ui.historialTipo !== "Todos" && m.tipo !== ui.historialTipo) return false;
      if (ui.historialResp !== "Todos" && m.responsable !== ui.historialResp) return false;
      return true;
    });
  }

  function viewHistorial() {
    const filtered = getFilteredHistorial();
    const entregas = filtered.filter((m) => m.tipo === "Entrega").length;
    const devoluciones = filtered.filter((m) => m.tipo === "Devolución").length;
    const perPage = 12;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (ui.historialPage > totalPages) ui.historialPage = totalPages;
    const start = (ui.historialPage - 1) * perPage;
    const rows = filtered.slice(start, start + perPage);

    const responsables = [...new Set(state.historial.map((h) => h.responsable))];

    return `
      <div class="breadcrumb">Portal de aliados / Historial</div>
      <div class="section-heading">
        <div>
          <h1>Cada envase, registrado.</h1>
          <p class="lead">Entregas y devoluciones de tu comercio para conciliar con el stock físico · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
        </div>
        <div class="section-heading-actions">
          <button class="btn secondary sm" type="button" id="btn-export-csv">Exportar CSV</button>
          <span class="status">${esc(state.commerce.status)}</span>
        </div>
      </div>

      <div class="stats">
        <article class="stat">
          <span>Movimientos</span>
          <strong>${filtered.length}</strong>
          <small>${ui.historialRango === "hoy" ? "Hoy · 8 de octubre" : "Según filtro activo"}</small>
        </article>
        <article class="stat">
          <span>Envases entregados</span>
          <strong>${entregas}</strong>
          <small>Iniciaron un nuevo ciclo</small>
        </article>
        <article class="stat">
          <span>Envases devueltos</span>
          <strong>${devoluciones}</strong>
          <small>Listos para el próximo recojo</small>
        </article>
      </div>

      <section class="card">
        <h2 style="margin-bottom:14px;">Filtra los movimientos</h2>
        <div class="filters-grid">
          <label>
            Rango de fechas
            <select id="hist-rango">
              <option value="hoy" ${ui.historialRango === "hoy" ? "selected" : ""}>Hoy</option>
              <option value="7dias" ${ui.historialRango === "7dias" ? "selected" : ""}>Últimos 7 días</option>
              <option value="todos" ${ui.historialRango === "todos" ? "selected" : ""}>Todo el mes</option>
            </select>
          </label>
          <label>
            Tipo de movimiento
            <select id="hist-tipo">
              <option value="Todos" ${ui.historialTipo === "Todos" ? "selected" : ""}>Todos</option>
              <option value="Entrega" ${ui.historialTipo === "Entrega" ? "selected" : ""}>Entrega</option>
              <option value="Devolución" ${ui.historialTipo === "Devolución" ? "selected" : ""}>Devolución</option>
            </select>
          </label>
          <label>
            Responsable
            <select id="hist-resp">
              <option value="Todos">Todos</option>
              ${responsables
                .map((r) => `<option value="${esc(r)}" ${ui.historialResp === r ? "selected" : ""}>${esc(r)}</option>`)
                .join("")}
            </select>
          </label>
          <button class="btn primary sm" type="button" id="btn-hist-apply" style="min-height:46px;">Filtrar</button>
          <button class="btn ghost sm" type="button" id="btn-hist-clear" style="min-height:46px;">Limpiar</button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Fecha y hora</th>
                <th>Tipo</th>
                <th>Código del envase</th>
                <th>Responsable</th>
                <th>Registro</th>
              </tr>
            </thead>
            <tbody>
              ${
                rows.length === 0
                  ? `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:24px;">No hay movimientos para los filtros seleccionados.</td></tr>`
                  : rows
                      .map(
                        (m) => `
                    <tr>
                      <td>${esc(m.fecha)}</td>
                      <td><span class="badge ${m.tipo === "Entrega" ? "" : "info"}">${esc(m.tipo)}</span></td>
                      <td><strong>${esc(m.code)}</strong></td>
                      <td>${esc(m.responsable)}</td>
                      <td>${esc(m.registro)}</td>
                    </tr>`
                      )
                      .join("")
              }
            </tbody>
          </table>
        </div>

        <div class="table-footer">
          <span>Mostrando ${rows.length ? `${start + 1}-${start + rows.length}` : "0"} de ${filtered.length} · Más recientes primero</span>
          <div class="pagination">
            <button class="btn ghost sm" type="button" data-hist-page="${ui.historialPage - 1}" ${ui.historialPage <= 1 ? "disabled" : ""}>Anterior</button>
            <button class="btn ghost sm" type="button" data-hist-page="${ui.historialPage + 1}" ${ui.historialPage >= totalPages ? "disabled" : ""}>Siguiente</button>
          </div>
        </div>
      </section>
    `;
  }

  // ------------------------------------------------------------
  // 08. PROMOCIONES (Mockups págs. 14, 15, 16, 24, 39, 40) — SOLO DUEÑO
  // ------------------------------------------------------------
  function viewPromociones() {
    const activas = state.promociones.filter((p) => p.estado === "Activa");
    const vencidas = state.promociones.filter((p) => p.estado === "Vencida");
    const canjesMes = activas.reduce((acc, p) => acc + p.canjes, 0);
    const ecoPuntosMes = activas.reduce((acc, p) => acc + p.canjes * p.puntos, 0);

    let list = state.promociones;
    if (ui.promosFilter === "activas") list = activas;
    if (ui.promosFilter === "vencidas") list = vencidas;

    const banner = ui.promoBanner;
    ui.promoBanner = null;

    return `
      <div class="breadcrumb">Portal de aliados / Promociones</div>
      <div class="section-heading">
        <div>
          <h1>Premia a quien devuelve.</h1>
          <p class="lead">Las promociones que publiques se canjean con eco-puntos en el catálogo del consumidor · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
        </div>
        <div class="section-heading-actions">
          <button class="btn primary sm" type="button" data-portal-nav="promocion-nueva">+ Nueva promoción</button>
          <span class="status">${esc(state.commerce.status)}</span>
        </div>
      </div>

      ${
        banner
          ? `<div class="alert-banner success"><b>✓ ${esc(banner)}</b></div>`
          : ""
      }

      <div class="stats">
        <article class="stat">
          <span>Promociones activas</span>
          <strong>${activas.length}</strong>
          <small>Visibles en el catálogo de recompensas</small>
        </article>
        <article class="stat">
          <span>Canjes del mes</span>
          <strong>${canjesMes}</strong>
          <small>Octubre de 2026</small>
        </article>
        <article class="stat">
          <span>Eco-puntos canjeados</span>
          <strong>${ecoPuntosMes.toLocaleString("es-PE")}</strong>
          <small>En tus promociones este mes</small>
        </article>
      </div>

      <section class="card">
        <div class="table-toolbar">
          <h2 style="margin:0;">Tus promociones</h2>
          <div class="chip-row">
            <button type="button" class="chip ${ui.promosFilter === "todas" ? "active" : ""}" data-promo-filter="todas">Todas ${state.promociones.length}</button>
            <button type="button" class="chip ${ui.promosFilter === "activas" ? "active" : ""}" data-promo-filter="activas">Activas ${activas.length}</button>
            <button type="button" class="chip ${ui.promosFilter === "vencidas" ? "active" : ""}" data-promo-filter="vencidas">Vencidas ${vencidas.length}</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Promoción</th>
                <th>Costo</th>
                <th>Vigencia</th>
                <th>Estado</th>
                <th>Canjes</th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (p) => `
                <tr>
                  <td>
                    <strong>${esc(p.titulo)}</strong>
                    <span class="cell-sub">${esc(p.beneficio)}</span>
                  </td>
                  <td>${p.puntos} eco-puntos</td>
                  <td>${esc(p.vigenciaTexto)}</td>
                  <td><span class="badge ${p.estado === "Activa" ? "" : "neutral"}">${esc(p.estado)}</span></td>
                  <td><strong>${p.canjes}</strong></td>
                  <td><button class="link-btn" type="button" data-open-promo="${esc(p.id)}">Ver detalle</button></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="table-footer">
          <span>Mostrando ${list.length} de ${state.promociones.length}</span>
        </div>
      </section>
    `;
  }

  function openPromoDrawer(promoId) {
    const p = state.promociones.find((x) => x.id === promoId);
    if (!p) return;
    const porUsar = Math.max(0, p.canjes - p.utilizados);
    openDrawer(`
      <div class="drawer-head">
        <div>
          <span class="eyebrow">PROMOCIÓN</span>
          <h2 id="drawer-title" style="margin:4px 0 8px;">${esc(p.titulo)}</h2>
          <span class="badge ${p.estado === "Activa" ? "" : "neutral"}">${esc(p.estado)}</span>
        </div>
        <button class="close-x" type="button" data-close-drawer>×</button>
      </div>

      <div class="stats" style="margin:14px 0 18px;gap:10px;">
        <article class="stat" style="min-height:92px;padding:14px;">
          <strong style="font-size:24px;">${p.canjes}</strong>
          <small>canjes</small>
        </article>
        <article class="stat" style="min-height:92px;padding:14px;">
          <strong style="font-size:24px;">${p.utilizados}</strong>
          <small>utilizados</small>
        </article>
        <article class="stat" style="min-height:92px;padding:14px;">
          <strong style="font-size:24px;">${porUsar}</strong>
          <small>por usar</small>
        </article>
      </div>

      <div class="kv-list">
        <div class="kv-row"><span>Beneficio</span><b>${esc(p.beneficio)}</b></div>
        <div class="kv-row"><span>Costo</span><b>${p.puntos} eco-puntos</b></div>
        <div class="kv-row"><span>Vigencia</span><b>${esc(p.vigenciaTexto)}</b></div>
        <div class="kv-row"><span>Estado</span><b>${esc(p.estado)}</b></div>
        <div class="kv-row"><span>Cupón de prueba (Caja)</span><b>${esc(p.couponCode)}</b></div>
      </div>

      <h3 style="margin-top:18px;">Así se ve en el catálogo</h3>
      <div class="catalog-preview">
        <div class="catalog-preview-top">
          <div class="avatar">${esc(initials(state.commerce.name))}</div>
          <div>
            <strong>${esc(state.commerce.name)}</strong>
            <span class="cell-sub">${esc(state.commerce.district)} · 350 m</span>
          </div>
        </div>
        <h3 style="margin:0 0 4px;">${esc(p.titulo)}</h3>
        <p class="lead">${esc(p.beneficio)}</p>
        <div class="catalog-preview-foot">
          <strong>${p.puntos} eco-puntos</strong>
          <span class="pill">Canjear</span>
        </div>
      </div>

      <div class="drawer-actions">
        <button class="btn ghost" type="button" data-toggle-promo="${esc(p.id)}">
          ${p.estado === "Activa" ? "Finalizar promoción" : "Reactivar promoción"}
        </button>
        <button class="btn primary" type="button" data-close-drawer>Cerrar</button>
      </div>
    `);
  }

  function viewPromocionNueva() {
    return `
      <div class="breadcrumb">Portal de aliados / Promociones / Nueva promoción</div>
      <div class="section-heading">
        <div>
          <h1>Crea una promoción.</h1>
          <p class="lead">Define qué ofreces y cuántos eco-puntos cuesta. Al publicar, aparece como Activa en el catálogo.</p>
        </div>
      </div>

      <div class="grid-asymmetric">
        <form class="card" id="form-promo-nueva" style="display:flex;flex-direction:column;gap:15px;">
          <label>
            Nombre de la promoción
            <input id="promo-titulo" value="10% de descuento en tu compra" required />
          </label>

          <label>
            Beneficio ofrecido
            <input id="promo-beneficio" value="10% de descuento en cualquier compra" required />
            <div class="chip-row" style="margin-top:4px;">
              <button type="button" class="chip" data-promo-ben="10% de descuento en cualquier compra">10% de descuento</button>
              <button type="button" class="chip" data-promo-ben="2x1 en bebidas seleccionadas">2x1</button>
              <button type="button" class="chip" data-promo-ben="1 café americano o producto gratis">Producto gratis</button>
            </div>
          </label>

          <label>
            Costo en eco-puntos
            <input id="promo-puntos" type="number" min="50" max="5000" step="50" value="300" required />
            <div class="chip-row" style="margin-top:4px;">
              ${[100, 200, 300, 500].map((pts) => `<button type="button" class="chip" data-promo-pts="${pts}">${pts}</button>`).join("")}
            </div>
          </label>

          <div class="grid-2" style="margin-bottom:0;gap:12px;">
            <label>
              Vigencia desde
              <input id="promo-desde" type="date" value="2026-10-09" required />
            </label>
            <label>
              Vigencia hasta
              <input id="promo-hasta" type="date" value="2026-10-31" required />
            </label>
          </div>

          <p class="form-error" id="err-promo" hidden></p>

          <div class="modal-actions" style="margin-top:8px;">
            <button class="btn ghost" type="button" data-portal-nav="promociones">Cancelar</button>
            <button class="btn primary" type="submit">Publicar</button>
          </div>
        </form>

        <aside class="card" style="height:fit-content;">
          <h3>Vista previa en el catálogo</h3>
          <p class="field-hint" style="margin-bottom:14px;">Se actualiza mientras escribes.</p>
          <div class="catalog-preview">
            <div class="catalog-preview-top">
              <div class="avatar">${esc(initials(state.commerce.name))}</div>
              <div>
                <strong>${esc(state.commerce.name)}</strong>
                <span class="cell-sub">${esc(state.commerce.district)} · 350 m</span>
              </div>
            </div>
            <h3 id="prev-promo-titulo" style="margin:0 0 4px;">10% de descuento en tu compra</h3>
            <p class="lead" id="prev-promo-beneficio">10% de descuento en cualquier compra</p>
            <small class="field-hint" id="prev-promo-vigencia">Vigencia: 9 oct–31 oct</small>
            <div class="catalog-preview-foot">
              <strong id="prev-promo-puntos">300 eco-puntos</strong>
              <span class="pill">Canjear</span>
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  // ------------------------------------------------------------
  // 09. AHORRO E IMPACTO (Mockups págs. 1, 2, 3, 4) — SOLO DUEÑO
  // ------------------------------------------------------------
  function viewImpacto() {
    const tab = ui.impactoTab;
    const costUnit = state.ahorro.cantidadMensual > 0 ? state.ahorro.gastoMensual / state.ahorro.cantidadMensual : 0;
    const ahorroMes = state.ahorro.envasesMes * costUnit;
    const envasesAcum = state.ahorro.envasesAgosto + state.ahorro.envasesSeptiembre + state.ahorro.envasesMes;
    const ahorroAgo = state.ahorro.envasesAgosto * costUnit;
    const ahorroSep = state.ahorro.envasesSeptiembre * costUnit;
    const ahorroAcum = ahorroAgo + ahorroSep + ahorroMes;

    // Impacto ambiental: ~0.028 kg plástico y ~0.09 kg CO2 por envase
    const plastMes = state.ahorro.envasesMes * 0.028;
    const co2Mes = state.ahorro.envasesMes * 0.09;
    const plastAgo = state.ahorro.envasesAgosto * 0.028;
    const plastSep = state.ahorro.envasesSeptiembre * 0.028;
    const plastAcum = envasesAcum * 0.028;
    const co2Acum = envasesAcum * 0.09;

    const tabsHtml = `
      <div class="sub-tabs">
        <button class="sub-tab ${tab === "ahorro" ? "active" : ""}" type="button" data-impacto-tab="ahorro">Mi ahorro</button>
        <button class="sub-tab ${tab === "impacto" ? "active" : ""}" type="button" data-impacto-tab="impacto">Mi impacto</button>
        <button class="sub-tab ${tab === "gasto" ? "active" : ""}" type="button" data-impacto-tab="gasto">Mi gasto actual</button>
      </div>
    `;

    if (tab === "ahorro") {
      const maxBar = Math.max(ahorroAgo, ahorroSep, ahorroMes, 100);
      return `
        <div class="breadcrumb">Portal de aliados / Ahorro e impacto</div>
        <div class="section-heading">
          <div>
            <h1>Tu ahorro, envase a envase.</h1>
            <p class="lead">Así rinde Refill &amp; Go en ${esc(state.commerce.name)} · Octubre de 2026</p>
            <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
          </div>
          <span class="status">${esc(state.commerce.status)}</span>
        </div>

        ${tabsHtml}

        <div class="stats">
          <article class="stat mint">
            <span>Ahorro estimado del mes</span>
            <strong>${formatMoney(ahorroMes)}</strong>
            <small>${state.ahorro.envasesMes} envases × ${formatMoney(costUnit)} por descartable</small>
          </article>
          <article class="stat">
            <span>Envases entregados en el mes</span>
            <strong>${state.ahorro.envasesMes}</strong>
            <small>Del 1 al 8 de octubre · Se actualiza con cada entrega confirmada</small>
          </article>
          <article class="stat">
            <span>Costo referencial por descartable</span>
            <strong>${formatMoney(costUnit)}</strong>
            <small>Calculado con tu gasto actual</small>
          </article>
        </div>

        <div class="grid-asymmetric">
          <section class="card">
            <div class="card-head">
              <div>
                <h2>Evolución de tu ahorro</h2>
                <p class="lead">Ahorro estimado por mes · En soles · Agosto a octubre de 2026</p>
              </div>
              <span class="badge">Octubre en curso</span>
            </div>
            <div class="bar-chart">
              <div class="bar-col">
                <span class="bar-val">S/ ${Math.round(ahorroAgo)}</span>
                <div class="bar-fill" style="height:${Math.max(12, Math.round((ahorroAgo / maxBar) * 165))}px"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">S/ ${Math.round(ahorroSep)}</span>
                <div class="bar-fill highlight" style="height:${Math.max(12, Math.round((ahorroSep / maxBar) * 165))}px"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">S/ ${Math.round(ahorroMes)}</span>
                <div class="bar-fill current" style="height:${Math.max(12, Math.round((ahorroMes / maxBar) * 165))}px"></div>
              </div>
            </div>
            <div class="bar-labels">
              <span>Agosto</span>
              <span>Septiembre</span>
              <span>Octubre</span>
            </div>
          </section>

          <aside class="card" style="display:flex;flex-direction:column;justify-content:space-between;background:var(--mint-soft);border-color:#cdebd9;">
            <div>
              <span class="eyebrow">ACUMULADO</span>
              <h2 style="margin:6px 0;">Ahorro acumulado</h2>
              <strong style="font-size:40px;color:var(--forest);display:block;margin:12px 0;">${formatMoney(ahorroAcum)}</strong>
              <p class="lead">${envasesAcum.toLocaleString("es-PE")} envases entregados desde agosto. Cada nueva entrega se suma automáticamente.</p>
            </div>
            <span class="badge" style="margin-top:16px;">✓ Línea base registrada</span>
          </aside>
        </div>

        <h2>Todo lo que necesitas, a un paso</h2>
        <div class="quick-grid">
          <article>
            <h3>Mi gasto actual</h3>
            <p>Actualiza tu costo en descartables.</p>
            <button class="btn secondary" type="button" data-impacto-tab="gasto" data-edit-gasto="1">Editar gasto actual</button>
          </article>
          <article>
            <h3>Mi impacto</h3>
            <p>Plástico y CO₂ que evitaste.</p>
            <button class="btn secondary" type="button" data-impacto-tab="impacto">Ver mi impacto</button>
          </article>
          <article>
            <h3>Certificado</h3>
            <p>Descarga tu certificado de sostenibilidad.</p>
            <button class="btn primary" type="button" id="btn-download-cert-shortcut">Ir a mi certificado</button>
          </article>
        </div>
      `;
    }

    if (tab === "impacto") {
      const maxKg = Math.max(plastAgo, plastSep, plastMes, 10);
      return `
        <div class="breadcrumb">Portal de aliados / Ahorro e impacto / Mi impacto</div>
        <div class="section-heading">
          <div>
            <h1>Lo que tu local deja de desechar.</h1>
            <p class="lead">Impacto ambiental de ${esc(state.commerce.name)} · ${todayLongEs()}</p>
            <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
          </div>
          <span class="status">${esc(state.commerce.status)}</span>
        </div>

        ${tabsHtml}

        <h2 style="margin-bottom:12px;">Este mes · octubre</h2>
        <div class="stats">
          <article class="stat mint">
            <span>Envases reutilizados</span>
            <strong>${state.ahorro.envasesMes}</strong>
            <small>Entregados del 1 al 8 de octubre</small>
          </article>
          <article class="stat">
            <span>Plástico evitado</span>
            <strong>${plastMes.toFixed(1)} kg</strong>
            <small>Descartables que no se usaron</small>
          </article>
          <article class="stat">
            <span>CO₂ evitado</span>
            <strong>${co2Mes.toFixed(1)} kg</strong>
            <small>Emisiones estimadas evitadas</small>
          </article>
        </div>

        <h2 style="margin-bottom:12px;">Acumulado desde agosto</h2>
        <div class="stats">
          <article class="stat">
            <span>Envases reutilizados</span>
            <strong>${envasesAcum.toLocaleString("es-PE")}</strong>
            <small>Ciclos completados</small>
          </article>
          <article class="stat">
            <span>Plástico evitado</span>
            <strong>${plastAcum.toFixed(1)} kg</strong>
            <small>Desde el inicio</small>
          </article>
          <article class="stat">
            <span>CO₂ evitado</span>
            <strong>${co2Acum.toFixed(1)} kg</strong>
            <small>Desde el inicio</small>
          </article>
        </div>

        <div class="grid-asymmetric">
          <section class="card">
            <div class="card-head">
              <div>
                <h2>Plástico evitado por mes</h2>
                <p class="lead">En kilogramos · Agosto a octubre de 2026</p>
              </div>
              <span class="badge">Octubre en curso</span>
            </div>
            <div class="bar-chart">
              <div class="bar-col">
                <span class="bar-val">${plastAgo.toFixed(1)} kg</span>
                <div class="bar-fill" style="height:${Math.max(12, Math.round((plastAgo / maxKg) * 165))}px"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">${plastSep.toFixed(1)} kg</span>
                <div class="bar-fill highlight" style="height:${Math.max(12, Math.round((plastSep / maxKg) * 165))}px"></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">${plastMes.toFixed(1)} kg</span>
                <div class="bar-fill current" style="height:${Math.max(12, Math.round((plastMes / maxKg) * 165))}px"></div>
              </div>
            </div>
            <div class="bar-labels">
              <span>Agosto</span>
              <span>Septiembre</span>
              <span>Octubre</span>
            </div>
          </section>

          <aside class="card" style="display:flex;flex-direction:column;justify-content:space-between;background:var(--mint-soft);border-color:#cdebd9;">
            <div>
              <span class="badge" style="margin-bottom:10px;">✓ Emitido</span>
              <h2>Certificado de sostenibilidad</h2>
              <p class="lead">Periodo certificado: agosto – septiembre de 2026. Emitido por la entidad ambiental aliada el 2 de octubre.</p>
            </div>
            <button class="btn primary" type="button" id="btn-download-cert" style="margin-top:18px;">Descargar certificado</button>
          </aside>
        </div>

        <div class="impact-banner" style="min-height:auto;">
          <div>
            <h3>Tu compromiso, a la vista de todos.</h3>
            <p>Cada envase que vuelve a empezar es un descartable menos. Comparte tu certificado con tus clientes.</p>
          </div>
        </div>
      `;
    }

    // Tab: Mi gasto actual (Mockups págs. 2 y 3)
    if (!ui.gastoEditing && state.ahorro.lineaBaseGuardada) {
      return `
        <div class="breadcrumb">Portal de aliados / Ahorro e impacto / Mi gasto actual</div>
        <div class="section-heading">
          <div>
            <h1>Cuéntanos cuánto gastabas en descartables.</h1>
            <p class="lead">Con este dato calculamos tu ahorro real con Refill &amp; Go.</p>
            <p class="updated-stamp">Actualizado · ${nowTimeStr()}</p>
          </div>
          <span class="status">${esc(state.commerce.status)}</span>
        </div>

        ${tabsHtml}

        <div class="alert-banner success">
          <div>
            <b>✓ Línea base guardada</b>
            <div>Aplicamos tu gasto actual al cálculo de ahorro estimado.</div>
          </div>
          <button class="btn primary sm" type="button" data-impacto-tab="ahorro">Ver mi ahorro</button>
        </div>

        <div class="stats">
          <article class="stat">
            <span>Gasto mensual en descartables</span>
            <strong>${formatMoney(state.ahorro.gastoMensual)}</strong>
            <small>Línea base registrada</small>
          </article>
          <article class="stat">
            <span>Cantidad aproximada</span>
            <strong>${state.ahorro.cantidadMensual.toLocaleString("es-PE")}</strong>
            <small>Descartables por mes</small>
          </article>
          <article class="stat mint">
            <span>Costo por descartable</span>
            <strong>${formatMoney(costUnit)}</strong>
            <small>Usado para tu ahorro estimado</small>
          </article>
        </div>

        <section class="card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
          <div>
            <h3>Tu ahorro ya está en marcha.</h3>
            <p class="lead">Se actualiza solo cada vez que confirmas una entrega de envase. Sin hojas de cálculo, sin pasos extra.</p>
          </div>
          <div class="chip-row">
            <button class="btn primary sm" type="button" data-impacto-tab="ahorro">Ver mi ahorro</button>
            <button class="btn secondary sm" type="button" id="btn-edit-gasto">Editar gasto actual</button>
          </div>
        </section>
      `;
    }

    return `
      <div class="breadcrumb">Portal de aliados / Ahorro e impacto / Mi gasto actual</div>
      <div class="section-heading">
        <div>
          <h1>Cuéntanos cuánto gastabas en descartables.</h1>
          <p class="lead">Con este dato calculamos tu ahorro real con Refill &amp; Go.</p>
        </div>
        <span class="status">${esc(state.commerce.status)}</span>
      </div>

      ${tabsHtml}

      <div class="grid-asymmetric">
        <form class="card" id="form-gasto-actual" style="display:flex;flex-direction:column;gap:16px;">
          <div>
            <h2>Línea base mensual</h2>
            <p class="lead">Ingresa valores aproximados; podrás actualizarlos cuando quieras.</p>
          </div>

          <label>
            Gasto mensual aproximado en descartables (S/)
            <input id="gasto-soles" type="number" step="0.01" min="1" value="${state.ahorro.gastoMensual}" required />
            <small class="field-hint">Hasta 2 decimales.</small>
          </label>

          <label>
            Cantidad mensual aproximada de descartables
            <input id="gasto-cant" type="number" step="1" min="1" value="${state.ahorro.cantidadMensual}" required />
            <small class="field-hint">Envases, vasos y bolsas que usabas cada mes.</small>
          </label>

          <div class="modal-actions" style="margin-top:4px;">
            <button class="btn ghost" type="button" id="btn-cancel-gasto">Cancelar</button>
            <button class="btn primary" type="submit">Guardar</button>
          </div>
        </form>

        <aside class="card" style="background:var(--mint-soft);border-color:#cdebd9;">
          <h3>Así se calculará tu ahorro</h3>
          <div class="kv-list">
            <div class="kv-row"><span>Costo referencial por descartable</span><b id="calc-unit">${formatMoney(costUnit)}</b></div>
            <div class="kv-row"><span>Fórmula</span><span id="calc-formula">${formatMoney(state.ahorro.gastoMensual)} ÷ ${state.ahorro.cantidadMensual.toLocaleString("es-PE")} descartables</span></div>
            <div class="kv-row"><span>Envases entregados este mes</span><b>${state.ahorro.envasesMes}</b></div>
            <div class="kv-row"><span>Ahorro del mes</span><b id="calc-mes">${formatMoney(ahorroMes)}</b></div>
          </div>
        </aside>
      </div>
    `;
  }

  // ------------------------------------------------------------
  // 10. PERSONAL (Mockups págs. 5–10) — SOLO DUEÑO
  // ------------------------------------------------------------
  function viewPersonal() {
    const activeCaja = state.staff.filter((s) => s.role !== "Dueño" && s.status === "Activa").length;
    const pendingInvites = state.staff.filter((s) => s.status === "Invitación enviada");
    const movsHoyTotal = state.stock.entregadosHoy + state.stock.devueltosHoy;
    const banner = ui.personalBanner;
    ui.personalBanner = null;

    return `
      <div class="breadcrumb">Portal de aliados / Personal</div>
      <div class="section-heading">
        <div>
          <h1>Tu equipo, con acceso a lo justo.</h1>
          <p class="lead">Gestiona las cuentas de trabajadores de ${esc(state.commerce.name)} · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado al entrar · ${nowTimeStr()}</p>
        </div>
        <div class="section-heading-actions">
          <button class="btn primary sm" type="button" data-portal-nav="personal-nuevo">+ Nuevo personal</button>
          <span class="status">${esc(state.commerce.status)}</span>
        </div>
      </div>

      ${
        banner
          ? `<div class="alert-banner success">
              <div>
                <b>✓ ${esc(banner.title)}</b>
                <div>${esc(banner.body)}</div>
              </div>
            </div>`
          : ""
      }

      <div class="stats">
        <article class="stat">
          <span>Cuentas de equipo activas</span>
          <strong>${activeCaja}</strong>
          <small>Con acceso según rol (Caja y Encargado)</small>
        </article>
        <article class="stat">
          <span>Movimientos registrados hoy</span>
          <strong>${movsHoyTotal}</strong>
          <small>${state.stock.entregadosHoy} entregas · ${state.stock.devueltosHoy} devoluciones</small>
        </article>
        <article class="stat">
          <span>Invitaciones pendientes</span>
          <strong>${pendingInvites.length}</strong>
          <small>${pendingInvites.length ? `${esc(pendingInvites[0].name)} · enviada hoy` : "Todo tu equipo ya ingresó"}</small>
        </article>
      </div>

      <section class="card">
        <div class="card-head">
          <h2>Equipo del comercio</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Último acceso</th>
                <th>Mov. hoy</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              ${state.staff
                .map((u) => {
                  const stCls = u.status === "Activa" ? "" : u.status === "Desactivada" ? "danger" : "warning";
                  const roleCls = u.role === "Dueño" ? "role-dueno" : u.role === "Encargado" ? "role-encargado" : "role-caja";
                  return `
                    <tr>
                      <td>
                        <div class="avatar-cell">
                          <div class="avatar ${u.role === "Dueño" ? "dark" : ""}">${esc(initials(u.name))}</div>
                          <div>
                            <strong>${esc(u.name)}</strong>
                            <span class="cell-sub">${esc(u.email)}</span>
                          </div>
                        </div>
                      </td>
                      <td><span class="role-badge ${roleCls}">${esc(u.role)}</span></td>
                      <td><span class="badge ${stCls}">${esc(u.status)}</span></td>
                      <td>${esc(u.lastAccess || "—")}</td>
                      <td><strong>${u.movHoy || "—"}</strong></td>
                      <td>
                        ${
                          u.role === "Dueño"
                            ? `<span class="field-hint">Cuenta principal</span>`
                            : `<button class="link-btn" type="button" data-open-staff="${esc(u.id)}">${
                                u.status === "Desactivada" ? "Ver historial" : "Ver cuenta"
                              }</button>`
                        }
                      </td>
                    </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <div class="impact-banner" style="min-height:auto;margin-top:20px;">
        <div>
          <h3>Acceso por roles, simple y seguro.</h3>
          <p>Tu equipo registra entregas, devoluciones o gestiona stock sin compartir tu contraseña de dueño.</p>
        </div>
      </div>
    `;
  }

  function renderRolePermsHtml(role) {
    if (role === "Encargado") {
      return `
        <h3>Qué podrá hacer el rol Encargado</h3>
        <p class="lead">Control operativo de mostrador, stock y custodia.</p>
        <ul class="perm-list">
          <li class="perm-ok">✓ Inicio y Caja (Validar QR)</li>
          <li class="perm-ok">✓ Inventario y reportar envases</li>
          <li class="perm-ok">✓ Reposición y recepción de envases</li>
          <li class="perm-ok">✓ Clientes y custodia</li>
          <li class="perm-no">✕ Historial y Promociones</li>
          <li class="perm-no">✕ Ahorro e impacto, Personal y Perfil</li>
        </ul>
      `;
    }
    return `
      <h3>Qué podrá hacer el rol Caja</h3>
      <p class="lead">Acceso limitado a lo que necesita en el mostrador.</p>
      <ul class="perm-list">
        <li class="perm-ok">✓ Inicio (resumen del día)</li>
        <li class="perm-ok">✓ Caja (Entregar, devolución y cupón)</li>
        <li class="perm-no">✕ Inventario y Reposición</li>
        <li class="perm-no">✕ Clientes y custodia</li>
        <li class="perm-no">✕ Historial, Promociones y Ahorro</li>
        <li class="perm-no">✕ Personal y Perfil del comercio</li>
      </ul>
    `;
  }

  function viewPersonalNuevo() {
    return `
      <div class="breadcrumb">Portal de aliados / Personal / Nuevo personal</div>
      <div class="section-heading">
        <div>
          <h1>Suma a alguien a tu equipo.</h1>
          <p class="lead">Crea una cuenta con acceso según rol y envía la invitación por correo.</p>
        </div>
      </div>

      <div class="grid-asymmetric">
        <form class="card" id="form-personal-nuevo" style="display:flex;flex-direction:column;gap:15px;" novalidate>
          <div>
            <h2>Datos de la cuenta</h2>
            <p class="lead">La persona podrá iniciar sesión de inmediato con las credenciales que definas.</p>
          </div>

          <label>
            Nombre completo
            <input id="staff-name" placeholder="Ej. Camila Torres" required />
          </label>

          <label>
            Correo electrónico
            <input id="staff-email" type="email" placeholder="camila.torres@cafebrote.pe" required />
            <small class="field-hint">Enviaremos la invitación a este correo.</small>
          </label>

          <label>
            Rol
            <select id="staff-role">
              <option value="Caja">Caja (solo Inicio y Caja)</option>
              <option value="Encargado">Encargado (Caja + Inventario, Reposición y Clientes)</option>
            </select>
          </label>

          <label>
            Contraseña inicial
            <input id="staff-pass" type="text" value="caja123" minlength="6" required />
            <small class="field-hint">Mínimo 6 caracteres. Compártela para su primer acceso.</small>
          </label>

          <p class="form-error" id="err-staff-new" hidden></p>

          <div class="modal-actions" style="margin-top:6px;">
            <button class="btn ghost" type="button" data-portal-nav="personal">Cancelar</button>
            <button class="btn primary" type="submit">Crear cuenta</button>
          </div>
        </form>

        <aside class="card" id="staff-role-preview" style="height:fit-content;background:var(--mint-soft);border-color:#cdebd9;">
          ${renderRolePermsHtml("Caja")}
        </aside>
      </div>
    `;
  }

  function viewPersonalDetalle() {
    const member = state.staff.find((s) => s.id === ui.personalSelectedId);
    if (!member) {
      ui.portalView = "personal";
      return viewPersonal();
    }
    const movs = state.historial.filter((h) => h.responsable === member.name);
    const stCls = member.status === "Activa" ? "" : member.status === "Desactivada" ? "danger" : "warning";

    return `
      <div class="breadcrumb">Portal de aliados / Personal / ${esc(member.name)}</div>
      <div class="section-heading">
        <div>
          <h1>Cuenta de ${esc(member.name)}.</h1>
          <p class="lead">Rol ${esc(member.role)} · Accesos y movimientos registrados</p>
        </div>
        <button class="btn ghost sm" type="button" data-portal-nav="personal">← Volver a personal</button>
      </div>

      <div class="grid-asymmetric-rev">
        <aside class="card" style="display:flex;flex-direction:column;gap:14px;height:fit-content;">
          <div class="avatar-cell">
            <div class="avatar" style="width:48px;height:48px;font-size:16px;">${esc(initials(member.name))}</div>
            <div>
              <strong>${esc(member.name)}</strong>
              <span class="cell-sub">${esc(member.email)}</span>
            </div>
          </div>

          <div class="chip-row">
            <span class="badge info">${esc(member.role)}</span>
            <span class="badge ${stCls}">${esc(member.status)}</span>
          </div>

          <div class="kv-list" style="margin:6px 0;">
            <div class="kv-row"><span>Cuenta creada</span><b>${esc(member.createdAt)}</b></div>
            <div class="kv-row"><span>Último acceso</span><b>${esc(member.lastAccess || "Aún sin ingreso")}</b></div>
            <div class="kv-row"><span>Contraseña demo</span><b>${esc(member.password)}</b></div>
          </div>

          <div>
            ${renderRolePermsHtml(member.role)}
          </div>

          ${
            member.status === "Desactivada"
              ? `<button class="btn secondary" type="button" data-reactivate-staff="${esc(member.id)}">Reactivar cuenta</button>`
              : `<button class="btn danger" type="button" data-deactivate-staff="${esc(member.id)}">Desactivar cuenta</button>`
          }
        </aside>

        <section class="card">
          <div class="card-head">
            <div>
              <h2>Movimientos registrados</h2>
              <p class="lead">${movs.length} movimientos registrados por ${esc(member.name.split(" ")[0])}</p>
            </div>
            <span class="badge">Historial conservado</span>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Movimiento</th>
                  <th>Código del envase</th>
                  <th>Registro</th>
                </tr>
              </thead>
              <tbody>
                ${
                  movs.length === 0
                    ? `<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:24px;">Aún no registra movimientos.</td></tr>`
                    : movs
                        .slice(0, 15)
                        .map(
                          (m) => `
                      <tr>
                        <td>${esc(m.hora || m.fecha)}</td>
                        <td><span class="badge ${m.tipo === "Entrega" ? "" : "info"}">${esc(m.tipo)}</span></td>
                        <td><strong>${esc(m.code)}</strong></td>
                        <td>${esc(m.registro)}</td>
                      </tr>`
                        )
                        .join("")
                }
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  function openDeactivateStaffModal(memberId) {
    const member = state.staff.find((s) => s.id === memberId);
    if (!member) return;
    openModal(`
      <div class="modal-head">
        <h2>¿Desactivar la cuenta de ${esc(member.name)}?</h2>
        <button class="close-x" type="button" data-close-modal>×</button>
      </div>
      <p class="lead">Cerraremos sus sesiones activas de inmediato. Su historial de movimientos se conserva para tu trazabilidad.</p>
      <div class="kv-list">
        <div class="kv-row"><span>Rol</span><b>${esc(member.role)}</b></div>
        <div class="kv-row"><span>Movimientos de hoy</span><b>${member.movHoy || 0}</b></div>
        <div class="kv-row"><span>Historial</span><b>Se conserva</b></div>
      </div>
      <div class="modal-actions">
        <button class="btn ghost" type="button" data-close-modal>Cancelar</button>
        <button class="btn danger-solid" type="button" data-confirm-deactivate="${esc(member.id)}">Desactivar cuenta</button>
      </div>
    `);
  }

  // ------------------------------------------------------------
  // 11. PERFIL DEL COMERCIO (Mockups págs. 11, 12, 13) — SOLO DUEÑO
  // ------------------------------------------------------------
  function viewPerfil() {
    const c = state.commerce;
    const todaySched = c.schedule.find((d) => d.isToday) || c.schedule[3];
    const banner = ui.perfilBanner;
    ui.perfilBanner = null;

    return `
      <div class="breadcrumb">Portal de aliados / Perfil del comercio</div>
      <div class="section-heading">
        <div>
          <h1>Así te encuentran tus clientes.</h1>
          <p class="lead">Datos y horario de ${esc(c.name)} · ${todayLongEs()}</p>
          <p class="updated-stamp">Actualizado · ${nowTimeStr()}</p>
        </div>
        <div class="section-heading-actions">
          <button class="btn primary sm" type="button" data-portal-nav="perfil-editar">Editar perfil</button>
          <span class="status">${esc(c.status)}</span>
        </div>
      </div>

      ${
        banner
          ? `<div class="alert-banner success">
              <div>
                <b>✓ Perfil actualizado</b>
                <div>Los consumidores ya ven tu nuevo horario y datos en el mapa de comercios.</div>
              </div>
            </div>`
          : ""
      }

      <div class="grid-asymmetric">
        <div style="display:flex;flex-direction:column;gap:20px;">
          <section class="card">
            <div class="avatar-cell" style="margin-bottom:16px;">
              <div class="avatar dark" style="width:46px;height:46px;font-size:15px;">${esc(initials(c.name))}</div>
              <div>
                <h2 style="margin:0;">${esc(c.name)}</h2>
                <span class="cell-sub">Comercio aliado · ${esc(c.district)}, Lima</span>
              </div>
            </div>
            <div class="kv-list" style="margin-bottom:0;">
              <div class="kv-row"><span>Nombre comercial</span><b>${esc(c.name)}</b></div>
              <div class="kv-row"><span>Dirección</span><b>${esc(c.fullAddress)}</b></div>
              <div class="kv-row"><span>Teléfono de contacto</span><b>${esc(formatPhone(c.phone))}</b></div>
              <div class="kv-row"><span>Responsable</span><b>${esc(c.responsible)}</b></div>
            </div>
          </section>

          <section class="card">
            <div class="card-head">
              <h2>Horario de atención</h2>
              <span class="badge">${banner ? "✓ Actualizado" : "Abierto ahora"}</span>
            </div>
            ${c.schedule
              .map(
                (s) => `
              <div class="schedule-row">
                <span>${esc(s.day)} ${s.isToday ? `<span class="badge" style="margin-left:6px;padding:2px 7px;font-size:10.5px;">hoy</span>` : ""}</span>
                <strong>${esc(s.open)}–${esc(s.close)} h</strong>
              </div>`
              )
              .join("")}
          </section>
        </div>

        <aside class="card" style="height:fit-content;">
          <h3>Así te ven los consumidores</h3>
          <p class="field-hint">En el mapa de comercios de la app.</p>
          <div class="map-preview">
            <span class="map-street-label">${esc(c.address)}</span>
            <div class="map-pin"></div>
            <div class="map-card-overlay">
              <strong>${esc(c.name)}</strong>
              <span class="cell-sub">${esc(c.address)} · Abierto hasta las ${esc(todaySched.close)}</span>
            </div>
          </div>
          <div class="mint-note" style="margin-top:12px;">
            <b>Viernes y sábado</b>
            <span>Horario de cierre actual: ${esc(c.schedule[4].close)} h y ${esc(c.schedule[5].close)} h</span>
          </div>
        </aside>
      </div>
    `;
  }

  function viewPerfilEditar() {
    const c = state.commerce;
    return `
      <div class="breadcrumb">Portal de aliados / Perfil del comercio / Editar</div>
      <div class="section-heading">
        <div>
          <h1>Mantén tu información al día.</h1>
          <p class="lead">Lo que cambies aquí lo verán los consumidores en el mapa.</p>
        </div>
      </div>

      <form id="form-perfil-editar" novalidate>
        <div class="grid-2">
          <section class="card" style="display:flex;flex-direction:column;gap:14px;">
            <div>
              <h2>Datos del local</h2>
              <p class="lead">Nombre, dirección y teléfono de contacto.</p>
            </div>
            <label>
              Nombre comercial
              <input id="prof-name" value="${esc(c.name)}" required />
            </label>
            <label>
              Dirección completa
              <input id="prof-address" value="${esc(c.fullAddress)}" required />
            </label>
            <label>
              Teléfono de contacto
              <input id="prof-phone" value="${esc(c.phone)}" maxlength="9" inputmode="numeric" required />
              <small class="field-hint">9 dígitos, sin espacios.</small>
            </label>
          </section>

          <section class="card">
            <div style="margin-bottom:14px;">
              <h2>Horario de atención</h2>
              <p class="lead">La hora de apertura debe ser anterior a la de cierre.</p>
            </div>
            ${c.schedule
              .map(
                (s, i) => `
              <div class="schedule-edit-row">
                <strong>${esc(s.day)}</strong>
                <input type="time" data-sched-open="${i}" value="${esc(s.open)}" required />
                <span style="text-align:center;color:var(--muted);">–</span>
                <input type="time" data-sched-close="${i}" value="${esc(s.close)}" required />
              </div>`
              )
              .join("")}
          </section>
        </div>

        <p class="form-error" id="err-perfil" hidden style="margin-bottom:14px;"></p>

        <div class="modal-actions" style="margin-top:0;">
          <button class="btn ghost" type="button" data-portal-nav="perfil">Cancelar</button>
          <button class="btn primary" type="submit">Guardar cambios</button>
        </div>
      </form>
    `;
  }

  // ============================================================
  // DESCARGAS REALES (CSV HISTORIAL & CERTIFICADO SOSTENIBILIDAD)
  // ============================================================
  function exportHistorialCSV() {
    const rows = getFilteredHistorial();
    const header = ["ID", "Fecha y hora", "Tipo", "Codigo envase", "Responsable", "Registro"];
    const lines = [
      header.join(","),
      ...rows.map((r) => [r.id, r.fecha, r.tipo, r.code, r.responsable, r.registro].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `historial-${state.commerce.name.toLowerCase().replace(/\s+/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Exportados ${rows.length} movimientos en CSV.`);
  }

  function downloadCertificate() {
    const envasesAcum = state.ahorro.envasesAgosto + state.ahorro.envasesSeptiembre + state.ahorro.envasesMes;
    const plast = (envasesAcum * 0.028).toFixed(1);
    const co2 = (envasesAcum * 0.09).toFixed(1);
    const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Certificado de Sostenibilidad - ${esc(state.commerce.name)}</title>
    <style>body{font-family:Inter,Arial,sans-serif;background:#f4faf6;color:#14532d;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px;}
    .cert{background:white;border:3px solid #2e9e5b;border-radius:24px;max-width:720px;padding:48px;text-align:center;box-shadow:0 16px 50px rgba(20,83,45,.12);}
    h1{font-size:32px;margin:12px 0;} .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:28px 0;}
    .box{background:#e8f6ee;border-radius:14px;padding:18px;} .box strong{font-size:28px;display:block;}</style></head>
    <body><div class="cert"><p style="letter-spacing:.1em;font-weight:700;color:#2e9e5b;">REFILL &amp; GO · CERTIFICADO DE SOSTENIBILIDAD</p>
    <h1>${esc(state.commerce.name)}</h1><p>${esc(state.commerce.fullAddress)}</p>
    <p>Se certifica la contribución activa en la reducción de envases descartables durante el periodo <strong>Agosto – Octubre 2026</strong>.</p>
    <div class="grid"><div class="box"><strong>${envasesAcum.toLocaleString("es-PE")}</strong>Envases reutilizados</div>
    <div class="box"><strong>${plast} kg</strong>Plástico evitado</div><div class="box"><strong>${co2} kg</strong>CO₂ evitado</div></div>
    <p style="font-size:13px;color:#6b7280;">Emitido por la entidad ambiental aliada de Refill &amp; Go · Lima, Perú</p></div></body></html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `certificado-sostenibilidad-${state.commerce.name.toLowerCase().replace(/\s+/g, "-")}.html`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Certificado de sostenibilidad descargado.");
  }

  // ============================================================
  // DELEGACIÓN DE EVENTOS GLOBALES
  // ============================================================
  document.addEventListener("click", (e) => {
    const target = e.target;

    // Pantallas públicas data-go
    const goEl = target.closest("[data-go]");
    if (goEl) {
      e.preventDefault();
      const dest = goEl.dataset.go;
      if (PUBLIC_SCREENS.includes(dest)) showAuthScreen(dest);
      else navigatePortal(dest);
      return;
    }

    // Navegación del portal data-portal-nav
    const pNav = target.closest("[data-portal-nav]");
    if (pNav) {
      e.preventDefault();
      if (pNav.dataset.portalNav === "reporte-envase") {
        ui.reporteTicket = null;
        ui.reportePhotoName = "";
        ui.reportePhotoSize = "";
        ui.reportePhotoDataUrl = "";
      }
      navigatePortal(pNav.dataset.portalNav);
      return;
    }

    // Autocompletar login demo
    const demoBtn = target.closest("[data-fill-login]");
    if (demoBtn) {
      $("#login-email").value = demoBtn.dataset.fillLogin;
      $("#login-password").value = demoBtn.dataset.fillPass;
      $("#err-ingreso").hidden = true;
      return;
    }

    // Cerrar drawer / modal
    if (target.closest("[data-close-drawer]")) {
      closeDrawer();
      return;
    }
    if (target.closest("[data-close-modal]")) {
      closeModal();
      return;
    }

    // Reset datos demo
    if (target.closest("#btn-reset-demo")) {
      localStorage.removeItem(STORAGE_KEY);
      state = buildDefaultState();
      closeModal();
      showAuthScreen("ingreso");
      notify("Datos de prueba restaurados.");
      return;
    }

    // Caja tabs & reset & simulated scan
    const cajaTabBtn = target.closest("[data-caja-tab]");
    if (cajaTabBtn) {
      ui.cajaTab = cajaTabBtn.dataset.cajaTab;
      ui.cajaResult = null;
      renderPortalView();
      return;
    }
    if (target.closest("[data-caja-reset]")) {
      ui.cajaResult = null;
      renderPortalView();
      return;
    }
    const fillCaja = target.closest("[data-fill-caja]");
    if (fillCaja) {
      const inp = $("#caja-code-input");
      if (inp) inp.value = fillCaja.dataset.fillCaja;
      return;
    }
    if (target.closest("#caja-camera-sim")) {
      let code = "RG-2048";
      if (ui.cajaTab === "entrega") {
        code = `RG-${2050 + state.stock.entregadosHoy}`;
      } else if (ui.cajaTab === "devolucion") {
        code = state.custodia[0]?.code || "RG-2048";
      } else {
        code = state.cupones.find((c) => c.estado === "Disponible")?.code || "BROTE8A2";
      }
      processCajaOperation(code, "QR");
      return;
    }

    // Inventario -> ir a custodia vencidos
    if (target.closest("[data-go-custodia-vencidos]")) {
      ui.clientesFilter = "vencidos";
      ui.clientesPage = 1;
      navigatePortal("clientes");
      return;
    }

    // Reportar envase chips / muestra / nuevo reporte
    const repChip = target.closest("[data-rep-chip]");
    if (repChip) {
      const sel = $("#rep-tipo");
      if (sel) sel.value = repChip.dataset.repChip;
      $$("[data-rep-chip]").forEach((b) => b.classList.remove("soft-active"));
      repChip.classList.add("soft-active");
      const err = $("#err-rep-tipo");
      if (err) err.hidden = true;
      return;
    }
    if (target.closest("#btn-sample-photo")) {
      ui.reportePhotoName = "envase-rajado.jpg";
      ui.reportePhotoSize = "1.8 MB";
      ui.reportePhotoDataUrl = "";
      renderPortalView();
      return;
    }
    if (target.closest("#btn-nuevo-reporte")) {
      ui.reporteTicket = null;
      ui.reportePhotoName = "";
      ui.reportePhotoSize = "";
      ui.reportePhotoDataUrl = "";
      renderPortalView();
      return;
    }

    // Reposición stepper y chips
    const repoChip = target.closest("[data-repo-qty]");
    if (repoChip) {
      ui.repoQty = Number(repoChip.dataset.repoQty);
      renderPortalView();
      return;
    }
    if (target.closest("#repo-minus")) {
      ui.repoQty = Math.max(10, ui.repoQty - 5);
      renderPortalView();
      return;
    }
    if (target.closest("#repo-plus")) {
      ui.repoQty = Math.min(200, ui.repoQty + 5);
      renderPortalView();
      return;
    }
    const advSol = target.closest("[data-advance-sol]");
    if (advSol) {
      const sol = state.reposiciones.find((r) => r.id === advSol.dataset.advanceSol);
      if (sol) {
        if (sol.estado === "Solicitada") sol.estado = "Programada";
        else if (sol.estado === "Programada") sol.estado = "En camino";
        saveState();
        notify(`Solicitud ${sol.id} ahora está: ${sol.estado}.`);
        renderPortalView();
      }
      return;
    }
    const cancelSol = target.closest("[data-cancel-sol]");
    if (cancelSol) {
      const id = cancelSol.dataset.cancelSol;
      openModal(`
        <div class="modal-head">
          <h2>¿Cancelar la solicitud ${esc(id)}?</h2>
          <button class="close-x" type="button" data-close-modal>×</button>
        </div>
        <p class="lead">Podrás crear una nueva solicitud cuando lo necesites.</p>
        <div class="modal-actions">
          <button class="btn ghost" type="button" data-close-modal>Volver</button>
          <button class="btn danger-solid" type="button" data-confirm-cancel-sol="${esc(id)}">Cancelar solicitud</button>
        </div>
      `);
      return;
    }
    const confirmCancelSol = target.closest("[data-confirm-cancel-sol]");
    if (confirmCancelSol) {
      const sol = state.reposiciones.find((r) => r.id === confirmCancelSol.dataset.confirmCancelSol);
      if (sol) {
        sol.estado = "Cancelada";
        saveState();
        closeModal();
        notify(`Solicitud ${sol.id} cancelada.`);
        renderPortalView();
      }
      return;
    }
    const recSol = target.closest("[data-receive-sol]");
    if (recSol) {
      const sol = state.reposiciones.find((r) => r.id === recSol.dataset.receiveSol);
      if (!sol) return;
      openModal(`
        <div class="modal-head">
          <h2>Confirmar recepción</h2>
          <button class="close-x" type="button" data-close-modal>×</button>
        </div>
        <p class="lead">Esperábamos <strong>${sol.reposicion} envases limpios</strong> (solicitud ${esc(sol.id)}).</p>
        <form id="form-confirm-recepcion" data-sol-id="${esc(sol.id)}" style="display:flex;flex-direction:column;gap:14px;margin-top:14px;">
          <label>
            Envases que recibiste
            <input id="rec-qty-input" type="number" min="1" max="300" value="${sol.reposicion}" required />
          </label>
          <div class="modal-actions" style="margin-top:4px;">
            <button class="btn ghost" type="button" data-close-modal>Cancelar</button>
            <button class="btn primary" type="submit">Confirmar recepción</button>
          </div>
        </form>
      `);
      return;
    }

    // Clientes y custodia filtros, paginación y drawer
    const custFilter = target.closest("[data-cust-filter]");
    if (custFilter) {
      ui.clientesFilter = custFilter.dataset.custFilter;
      ui.clientesPage = 1;
      renderPortalView();
      return;
    }
    const custPage = target.closest("[data-cust-page]");
    if (custPage && !custPage.disabled) {
      ui.clientesPage = Number(custPage.dataset.custPage);
      renderPortalView();
      return;
    }
    const openCust = target.closest("[data-open-cust]");
    if (openCust) {
      openCustodiaDrawer(openCust.dataset.openCust);
      return;
    }
    const confReturn = target.closest("[data-confirm-cust-return]");
    if (confReturn) {
      const code = confReturn.dataset.confirmCustReturn;
      const user = getCurrentUser();
      const tStr = nowTimeStr();
      state.custodia = state.custodia.filter((c) => c.code !== code);
      state.stock.pendientesRecojo += 1;
      state.stock.devueltosHoy += 1;
      state.pendientesList.unshift({ code, recibido: `Hoy · ${tStr}`, estado: "Pendiente de recojo" });
      state.historial.unshift({
        id: `MOV-${Date.now().toString().slice(-4)}`,
        fecha: `8 oct · ${tStr}`,
        hora: tStr,
        rango: "hoy",
        tipo: "Devolución",
        code,
        responsable: user.name,
        registro: "Custodia",
      });
      user.movHoy = (user.movHoy || 0) + 1;
      saveState();
      closeDrawer();
      notify(`Devolución confirmada. ${code} salió de la lista de custodia.`);
      renderPortalView();
      return;
    }

    // Historial filtros, paginación y CSV
    if (target.closest("#btn-hist-apply")) {
      ui.historialRango = $("#hist-rango").value;
      ui.historialTipo = $("#hist-tipo").value;
      ui.historialResp = $("#hist-resp").value;
      ui.historialPage = 1;
      renderPortalView();
      return;
    }
    if (target.closest("#btn-hist-clear")) {
      ui.historialRango = "hoy";
      ui.historialTipo = "Todos";
      ui.historialResp = "Todos";
      ui.historialPage = 1;
      renderPortalView();
      return;
    }
    const histPage = target.closest("[data-hist-page]");
    if (histPage && !histPage.disabled) {
      ui.historialPage = Number(histPage.dataset.histPage);
      renderPortalView();
      return;
    }
    if (target.closest("#btn-export-csv")) {
      exportHistorialCSV();
      return;
    }

    // Promociones filtros, chips y drawer
    const promoFilter = target.closest("[data-promo-filter]");
    if (promoFilter) {
      ui.promosFilter = promoFilter.dataset.promoFilter;
      renderPortalView();
      return;
    }
    const openPromo = target.closest("[data-open-promo]");
    if (openPromo) {
      openPromoDrawer(openPromo.dataset.openPromo);
      return;
    }
    const togglePromo = target.closest("[data-toggle-promo]");
    if (togglePromo) {
      const p = state.promociones.find((x) => x.id === togglePromo.dataset.togglePromo);
      if (p) {
        p.estado = p.estado === "Activa" ? "Vencida" : "Activa";
        saveState();
        closeDrawer();
        notify(`Promoción "${p.titulo}" marcada como ${p.estado}.`);
        renderPortalView();
      }
      return;
    }
    const promoBen = target.closest("[data-promo-ben]");
    if (promoBen) {
      $("#promo-beneficio").value = promoBen.dataset.promoBen;
      updatePromoPreview();
      return;
    }
    const promoPts = target.closest("[data-promo-pts]");
    if (promoPts) {
      $("#promo-puntos").value = promoPts.dataset.promoPts;
      updatePromoPreview();
      return;
    }

    // Impacto tabs & certificado & gasto edit
    const impTab = target.closest("[data-impacto-tab]");
    if (impTab) {
      ui.impactoTab = impTab.dataset.impactoTab;
      ui.gastoEditing = impTab.dataset.editGasto === "1";
      renderPortalView();
      return;
    }
    if (target.closest("#btn-edit-gasto")) {
      ui.gastoEditing = true;
      renderPortalView();
      return;
    }
    if (target.closest("#btn-cancel-gasto")) {
      ui.gastoEditing = false;
      renderPortalView();
      return;
    }
    if (target.closest("#btn-download-cert") || target.closest("#btn-download-cert-shortcut")) {
      downloadCertificate();
      return;
    }

    // Personal detalle / desactivar / reactivar
    const openStaff = target.closest("[data-open-staff]");
    if (openStaff) {
      ui.personalSelectedId = openStaff.dataset.openStaff;
      navigatePortal("personal-detalle");
      return;
    }
    const deactStaff = target.closest("[data-deactivate-staff]");
    if (deactStaff) {
      openDeactivateStaffModal(deactStaff.dataset.deactivateStaff);
      return;
    }
    const confDeact = target.closest("[data-confirm-deactivate]");
    if (confDeact) {
      const m = state.staff.find((s) => s.id === confDeact.dataset.confirmDeactivate);
      if (m) {
        m.status = "Desactivada";
        m.lastAccess = `Hoy · ${nowTimeStr()}`;
        saveState();
        closeModal();
        ui.personalBanner = {
          title: "Cuenta desactivada",
          body: `Cerramos las sesiones de ${m.name}. Su historial de movimientos se conserva.`,
        };
        navigatePortal("personal");
      }
      return;
    }
    const reactStaff = target.closest("[data-reactivate-staff]");
    if (reactStaff) {
      const m = state.staff.find((s) => s.id === reactStaff.dataset.reactivateStaff);
      if (m) {
        m.status = "Activa";
        saveState();
        notify(`Cuenta de ${m.name} reactivada.`);
        renderPortalView();
      }
      return;
    }
  });

  // ============================================================
  // EVENTOS INPUT / CHANGE / SUBMIT DINÁMICOS DENTRO DEL PORTAL
  // ============================================================
  function updatePromoPreview() {
    const t = $("#promo-titulo")?.value || "Nombre de la promoción";
    const b = $("#promo-beneficio")?.value || "Beneficio ofrecido";
    const p = $("#promo-puntos")?.value || "0";
    const d = $("#promo-desde")?.value || "";
    const h = $("#promo-hasta")?.value || "";
    if ($("#prev-promo-titulo")) $("#prev-promo-titulo").textContent = t;
    if ($("#prev-promo-beneficio")) $("#prev-promo-beneficio").textContent = b;
    if ($("#prev-promo-puntos")) $("#prev-promo-puntos").textContent = `${p} eco-puntos`;
    if ($("#prev-promo-vigencia")) $("#prev-promo-vigencia").textContent = `Vigencia: ${formatDateRangeShort(d, h)}`;
  }

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "clientes-search") {
      ui.clientesSearch = t.value;
      ui.clientesPage = 1;
      renderPortalView();
      const inp = $("#clientes-search");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
      return;
    }
    if (t.id === "repo-qty") {
      ui.repoQty = Math.max(1, Number(t.value) || 0);
      const proj = $("#repo-projection");
      if (proj) proj.textContent = `${state.stock.limpios + ui.repoQty} envases limpios`;
      return;
    }
    if (t.id === "repo-nota") {
      ui.repoNota = t.value;
      return;
    }
    if (["promo-titulo", "promo-beneficio", "promo-puntos", "promo-desde", "promo-hasta"].includes(t.id)) {
      updatePromoPreview();
      return;
    }
    if (t.id === "gasto-soles" || t.id === "gasto-cant") {
      const soles = Number($("#gasto-soles")?.value) || 0;
      const cant = Number($("#gasto-cant")?.value) || 0;
      const unit = cant > 0 ? soles / cant : 0;
      if ($("#calc-unit")) $("#calc-unit").textContent = formatMoney(unit);
      if ($("#calc-formula")) $("#calc-formula").textContent = `${formatMoney(soles)} ÷ ${cant.toLocaleString("es-PE")} descartables`;
      if ($("#calc-mes")) $("#calc-mes").textContent = formatMoney(unit * state.ahorro.envasesMes);
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "clientes-sort") {
      ui.clientesSort = t.value;
      renderPortalView();
      return;
    }
    if (t.id === "repo-ventana") {
      ui.repoVentana = t.value;
      return;
    }
    if (t.id === "staff-role") {
      const preview = $("#staff-role-preview");
      if (preview) preview.innerHTML = renderRolePermsHtml(t.value);
      const passInp = $("#staff-pass");
      if (passInp && (passInp.value === "caja123" || passInp.value === "encargado123")) {
        passInp.value = t.value === "Encargado" ? "encargado123" : "caja123";
      }
      return;
    }
    if (t.id === "rep-foto-input" && t.files && t.files[0]) {
      const file = t.files[0];
      ui.reportePhotoName = file.name;
      ui.reportePhotoSize = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
      const reader = new FileReader();
      reader.onload = () => {
        ui.reportePhotoDataUrl = reader.result;
        renderPortalView();
      };
      reader.readAsDataURL(file);
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target;

    // Caja manual
    if (form.id === "form-caja-manual") {
      e.preventDefault();
      processCajaOperation($("#caja-code-input").value, "Ingreso manual");
      return;
    }

    // Reportar envase dañado o sucio
    if (form.id === "form-reporte-envase") {
      e.preventDefault();
      const tipo = $("#rep-tipo").value;
      const codigo = $("#rep-codigo").value.trim().toUpperCase();
      const errTipo = $("#err-rep-tipo");
      const errFoto = $("#err-rep-foto");
      let ok = true;
      if (!tipo) {
        errTipo.hidden = false;
        ok = false;
      } else errTipo.hidden = true;
      if (!ui.reportePhotoName) {
        errFoto.hidden = false;
        ok = false;
      } else errFoto.hidden = true;
      if (!ok) return;

      const tk = {
        id: `TK-${state.nextTicketSeq++}`,
        tipo,
        codigo,
        foto: ui.reportePhotoName,
        fecha: `8 oct. 2026, ${nowTimeStr()}`,
      };
      state.tickets.unshift(tk);
      ui.reporteTicket = tk;
      saveState();
      notify(`Reporte enviado · Ticket ${tk.id}`);
      renderPortalView();
      return;
    }

    // Nueva solicitud de reposición
    if (form.id === "form-reposicion") {
      e.preventDefault();
      const qty = Number($("#repo-qty").value) || 20;
      const ventana = $("#repo-ventana").value;
      const nota = $("#repo-nota").value.trim();
      const id = `SOL-0${state.nextSolSeq++}`;
      state.reposiciones.unshift({
        id,
        reposicion: qty,
        recojo: state.stock.pendientesRecojo,
        ventana: ventana.replace(/^Mañana,\s*/i, ""),
        nota,
        estado: "Solicitada",
      });
      ui.repoNota = "";
      saveState();
      notify(`Solicitud ${id} enviada. Estado: Solicitada.`);
      renderPortalView();
      return;
    }

    // Confirmar recepción de reposición
    if (form.id === "form-confirm-recepcion") {
      e.preventDefault();
      const solId = form.dataset.solId;
      const qty = Math.max(1, Number($("#rec-qty-input").value) || 0);
      const sol = state.reposiciones.find((r) => r.id === solId);
      if (sol) {
        sol.estado = "Completada";
        state.stock.limpios += qty;
        state.stock.pendientesRecojo = Math.max(0, state.stock.pendientesRecojo - sol.recojo);
        state.pendientesList = state.pendientesList.slice(sol.recojo);
        saveState();
        closeModal();
        notify(`Recepción confirmada. Sumamos ${qty} envases a tu barra.`);
        renderPortalView();
      }
      return;
    }

    // Nueva promoción
    if (form.id === "form-promo-nueva") {
      e.preventDefault();
      const titulo = $("#promo-titulo").value.trim();
      const beneficio = $("#promo-beneficio").value.trim();
      const puntos = Number($("#promo-puntos").value) || 0;
      const desde = $("#promo-desde").value;
      const hasta = $("#promo-hasta").value;
      const err = $("#err-promo");
      err.hidden = true;

      if (!titulo || !beneficio || puntos < 50) {
        err.textContent = "Completa nombre, beneficio y un costo mínimo de 50 eco-puntos.";
        err.hidden = false;
        return;
      }
      if (hasta < desde) {
        err.textContent = "La fecha de fin debe ser posterior a la fecha de inicio.";
        err.hidden = false;
        return;
      }
      const id = `PROMO-${Date.now().toString().slice(-4)}`;
      const couponCode = `BROTE${Math.floor(100 + Math.random() * 899)}`;
      state.promociones.unshift({
        id,
        titulo,
        beneficio,
        puntos,
        desde,
        hasta,
        vigenciaTexto: formatDateRangeShort(desde, hasta),
        estado: "Activa",
        canjes: 0,
        utilizados: 0,
        couponCode,
      });
      state.cupones.unshift({
        code: couponCode,
        promoId: id,
        titulo,
        beneficio,
        puntos,
        estado: "Disponible",
      });
      saveState();
      ui.promoBanner = `Promoción publicada. Ya está activa en el catálogo de recompensas (cupón de prueba: ${couponCode}).`;
      navigatePortal("promociones");
      return;
    }

    // Guardar gasto actual
    if (form.id === "form-gasto-actual") {
      e.preventDefault();
      const soles = Number($("#gasto-soles").value);
      const cant = Number($("#gasto-cant").value);
      if (soles > 0 && cant > 0) {
        state.ahorro.gastoMensual = soles;
        state.ahorro.cantidadMensual = cant;
        state.ahorro.lineaBaseGuardada = true;
        ui.gastoEditing = false;
        saveState();
        notify("Línea base actualizada y aplicada a tu ahorro.");
        renderPortalView();
      }
      return;
    }

    // Crear nuevo personal
    if (form.id === "form-personal-nuevo") {
      e.preventDefault();
      const name = $("#staff-name").value.trim();
      const email = $("#staff-email").value.trim().toLowerCase();
      const role = $("#staff-role").value;
      const password = $("#staff-pass").value;
      const err = $("#err-staff-new");
      err.hidden = true;

      if (!name || !email || !email.includes("@")) {
        err.textContent = "Ingresa un nombre completo y un correo electrónico válido.";
        err.hidden = false;
        return;
      }
      if (password.length < 6) {
        err.textContent = "La contraseña debe tener al menos 6 caracteres.";
        err.hidden = false;
        return;
      }
      if (state.staff.some((s) => s.email.toLowerCase() === email)) {
        err.textContent = "Ya existe una cuenta registrada con ese correo.";
        err.hidden = false;
        return;
      }

      state.staff.unshift({
        id: `USR-${Date.now().toString().slice(-4)}`,
        name,
        email,
        password,
        role,
        status: "Invitación enviada",
        createdAt: "8 de octubre de 2026",
        lastAccess: "Sin ingreso aún",
        movHoy: 0,
      });
      saveState();
      ui.personalBanner = {
        title: "Cuenta creada",
        body: `Enviamos una invitación a ${email} (rol ${role}). Ya puede iniciar sesión con la contraseña asignada.`,
      };
      navigatePortal("personal");
      return;
    }

    // Editar perfil del comercio
    if (form.id === "form-perfil-editar") {
      e.preventDefault();
      const name = $("#prof-name").value.trim();
      const fullAddress = $("#prof-address").value.trim();
      const phone = $("#prof-phone").value.trim();
      const err = $("#err-perfil");
      err.hidden = true;

      if (!name || !fullAddress) {
        err.textContent = "Completa el nombre comercial y la dirección.";
        err.hidden = false;
        return;
      }
      if (!/^\d{9}$/.test(phone)) {
        err.textContent = "El teléfono debe contener exactamente 9 dígitos, sin espacios.";
        err.hidden = false;
        return;
      }

      const newSchedule = state.commerce.schedule.map((s, i) => {
        const open = $(`[data-sched-open="${i}"]`).value;
        const close = $(`[data-sched-close="${i}"]`).value;
        return { ...s, open, close };
      });
      const invalidDay = newSchedule.find((s) => s.open >= s.close);
      if (invalidDay) {
        err.textContent = `En ${invalidDay.day}, la hora de apertura debe ser anterior a la de cierre.`;
        err.hidden = false;
        return;
      }

      state.commerce.name = name;
      state.commerce.fullAddress = fullAddress;
      state.commerce.address = fullAddress.split(",")[0].trim();
      state.commerce.phone = phone;
      state.commerce.schedule = newSchedule;
      saveState();
      ui.perfilBanner = true;
      navigatePortal("perfil");
    }
  });

  // ============================================================
  // MENÚ LATERAL RESPONSIVO (TABLET Y MÓVIL)
  // ============================================================
  const sidebarEl = $("#portal-sidebar");
  const sidebarBackdropEl = $("#sidebar-backdrop");
  const menuToggleBtn = $("#btn-menu-toggle");
  const sidebarCloseBtn = $("#btn-sidebar-close");

  function setMobileSidebar(open) {
    if (!sidebarEl || !sidebarBackdropEl || !menuToggleBtn) return;
    sidebarEl.classList.toggle("open", open);
    sidebarBackdropEl.hidden = !open;
    menuToggleBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  }

  menuToggleBtn?.addEventListener("click", () => {
    const isOpen = sidebarEl?.classList.contains("open");
    setMobileSidebar(!isOpen);
  });

  sidebarCloseBtn?.addEventListener("click", () => setMobileSidebar(false));
  sidebarBackdropEl?.addEventListener("click", () => setMobileSidebar(false));

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-portal-nav], #sidebar-brand, #btn-logout")) {
      setMobileSidebar(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebarEl?.classList.contains("open")) {
      setMobileSidebar(false);
    }
  });

  window.matchMedia("(min-width: 981px)").addEventListener("change", (e) => {
    if (e.matches) setMobileSidebar(false);
  });

  // ============================================================
  // INICIALIZACIÓN
  // ============================================================
  const activeUser = getCurrentUser();
  if (activeUser) {
    navigatePortal("inicio");
  } else {
    showAuthScreen("bienvenida");
  }
})();
