"use client";

import { useState, useEffect, useCallback } from "react";
import { Property } from "@/lib/types";

type View = "list" | "create" | "edit" | "settings";

const OPERATIONS = [
  { value: "venta", label: "Venta" },
  { value: "alquiler", label: "Alquiler" },
  { value: "obra-nueva", label: "Obra Nueva" },
  { value: "traspaso", label: "Traspaso" },
];

const TYPES = [
  { value: "piso", label: "Piso" },
  { value: "casa", label: "Casa / Chalet" },
  { value: "local", label: "Local Comercial" },
  { value: "terreno", label: "Terreno / Solar" },
  { value: "edificio", label: "Edificio" },
  { value: "solar", label: "Solar" },
];

const ISLANDS = [
  "Tenerife",
  "Gran Canaria",
  "Lanzarote",
  "Fuerteventura",
  "La Palma",
  "La Gomera",
  "El Hierro",
  "La Graciosa",
];

function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [properties, setProperties] = useState<Property[]>([]);
  const [view, setView] = useState<View>("list");
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Form state
  const [form, setForm] = useState({
    title: "",
    operation: "venta",
    type: "piso",
    price: "",
    municipality: "",
    island: "Tenerife",
    address: "",
    lat: "",
    lng: "",
    // Features
    bedrooms: "",
    bathrooms: "",
    area: "",
    plotArea: "",
    floor: "",
    staircase: "",
    door: "",
    totalFloors: "",
    orientation: "",
    yearBuilt: "",
    condition: "",
    energyCert: "",
    furnished: "",
    communityFees: "",
    // Booleans
    exterior: false,
    garage: false,
    garageSpaces: "",
    terrace: false,
    balcony: false,
    pool: false,
    elevator: false,
    airConditioning: false,
    heating: false,
    storageRoom: false,
    garden: false,
    builtInWardrobes: false,
    // Other
    description: "",
    featured: false,
    images: [] as string[],
  });

  const [uploadingImages, setUploadingImages] = useState(false);

  // Password change state
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdMsg, setPwdMsg] = useState("");
  const [pwdError, setPwdError] = useState(false);
  const [changingPwd, setChangingPwd] = useState(false);

  // Check auth on load
  useEffect(() => {
    fetch("/api/properties")
      .then((res) => {
        if (res.ok) {
          // Try a protected action to check auth
          return fetch("/api/auth", { method: "POST", body: JSON.stringify({ password: "" }) });
        }
        return null;
      })
      .finally(() => setCheckingAuth(false));

    // Simple check: try to see if we have a valid session by checking cookie presence
    // The real check happens when they try to do something
    const hasCookie = document.cookie.includes("mj-admin-session");
    if (hasCookie) setAuthenticated(true);
    setCheckingAuth(false);
  }, []);

  const loadProperties = useCallback(async () => {
    const res = await fetch("/api/properties");
    if (res.ok) {
      const data = await res.json();
      setProperties(data);
    }
  }, []);

  useEffect(() => {
    if (authenticated) loadProperties();
  }, [authenticated, loadProperties]);

  // Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPassword("");
    } else {
      setLoginError("Contraseña incorrecta");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  // Reset form
  const resetForm = () => {
    setForm({
      title: "",
      operation: "venta",
      type: "piso",
      price: "",
      municipality: "",
      island: "Tenerife",
      address: "",
      lat: "",
      lng: "",
      bedrooms: "",
      bathrooms: "",
      area: "",
      plotArea: "",
      floor: "",
      staircase: "",
      door: "",
      totalFloors: "",
      orientation: "",
      yearBuilt: "",
      condition: "",
      energyCert: "",
      furnished: "",
      communityFees: "",
      exterior: false,
      garage: false,
      garageSpaces: "",
      terrace: false,
      balcony: false,
      pool: false,
      elevator: false,
      airConditioning: false,
      heating: false,
      storageRoom: false,
      garden: false,
      builtInWardrobes: false,
      description: "",
      featured: false,
      images: [],
    });
  };

  // Load property into form for editing
  const startEdit = (property: Property) => {
    setEditingProperty(property);
    const ft = property.features;
    setForm({
      title: property.title,
      operation: property.operation,
      type: property.type,
      price: String(property.price),
      municipality: property.location.municipality,
      island: property.location.island,
      address: property.location.address || "",
      lat: property.location.lat ? String(property.location.lat) : "",
      lng: property.location.lng ? String(property.location.lng) : "",
      bedrooms: ft.bedrooms ? String(ft.bedrooms) : "",
      bathrooms: ft.bathrooms ? String(ft.bathrooms) : "",
      area: String(ft.area),
      plotArea: ft.plotArea ? String(ft.plotArea) : "",
      floor: ft.floor || "",
      staircase: ft.staircase || "",
      door: ft.door || "",
      totalFloors: ft.totalFloors ? String(ft.totalFloors) : "",
      orientation: ft.orientation || "",
      yearBuilt: ft.yearBuilt ? String(ft.yearBuilt) : "",
      condition: ft.condition || "",
      energyCert: ft.energyCert || "",
      furnished: ft.furnished || "",
      communityFees: ft.communityFees ? String(ft.communityFees) : "",
      exterior: ft.exterior || false,
      garage: ft.garage || false,
      garageSpaces: ft.garageSpaces ? String(ft.garageSpaces) : "",
      terrace: ft.terrace || false,
      balcony: ft.balcony || false,
      pool: ft.pool || false,
      elevator: ft.elevator || false,
      airConditioning: ft.airConditioning || false,
      heating: ft.heating || false,
      storageRoom: ft.storageRoom || false,
      garden: ft.garden || false,
      builtInWardrobes: ft.builtInWardrobes || false,
      description: property.description,
      featured: property.featured,
      images: [...property.images],
    });
    setView("edit");
  };

  // Image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    setUploadingImages(true);

    // Generate folder name from title or use temp
    const folder =
      form.title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "temp-upload";

    const formData = new FormData();
    for (const file of Array.from(files)) {
      formData.append("files", file);
    }
    formData.append("folder", folder);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const { urls } = await res.json();
      setForm((prev) => ({ ...prev, images: [...prev.images, ...urls] }));
    }

    setUploadingImages(false);
    e.target.value = "";
  };

  const removeImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // Save property (create or update)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = { ...form };

    if (view === "edit" && editingProperty) {
      const res = await fetch(`/api/properties/${editingProperty.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        await loadProperties();
        setView("list");
        resetForm();
        setEditingProperty(null);
      }
    } else {
      const res = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        await loadProperties();
        setView("list");
        resetForm();
      }
    }

    setSaving(false);
  };

  // Delete property
  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadProperties();
      setDeleteConfirm(null);
    }
  };

  // Change password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMsg("");
    setPwdError(false);

    if (newPwd !== confirmPwd) {
      setPwdMsg("Las contraseñas nuevas no coinciden");
      setPwdError(true);
      return;
    }
    if (newPwd.length < 6) {
      setPwdMsg("La nueva contraseña debe tener al menos 6 caracteres");
      setPwdError(true);
      return;
    }

    setChangingPwd(true);
    const res = await fetch("/api/auth", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
    });

    if (res.ok) {
      setPwdMsg("Contraseña cambiada correctamente");
      setPwdError(false);
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
    } else {
      const data = await res.json();
      setPwdMsg(data.error || "Error al cambiar la contraseña");
      setPwdError(true);
    }
    setChangingPwd(false);
  };

  // --- LOGIN SCREEN ---
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Cargando...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              Panel de Administración
            </h1>
            <p className="text-gray-500 text-sm mt-1">M.J. Gestión Inmobiliaria</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                placeholder="Introduce la contraseña"
                autoFocus
              />
            </div>
            {loginError && (
              <p className="text-red-600 text-sm">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-medium transition-colors"
            >
              Acceder
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- ADMIN PANEL ---
  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-sm";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <h1 className="text-lg font-bold text-gray-900">
            MJ Admin{" "}
            <span className="text-gray-400 font-normal text-sm">
              Panel de propiedades
            </span>
          </h1>
          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              className="text-sm text-amber-600 hover:text-amber-700"
            >
              Ver web
            </a>
            <button
              onClick={() => {
                setView("settings");
                setPwdMsg("");
                setCurrentPwd("");
                setNewPwd("");
                setConfirmPwd("");
              }}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Ajustes
            </button>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-500 hover:text-red-600 transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* --- LIST VIEW --- */}
        {view === "list" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Propiedades ({properties.length})
              </h2>
              <button
                onClick={() => {
                  resetForm();
                  setEditingProperty(null);
                  setView("create");
                }}
                className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                + Nueva propiedad
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">
                      Imagen
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">
                      Título
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600 hidden md:table-cell">
                      Operación
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600 hidden md:table-cell">
                      Tipo
                    </th>
                    <th className="text-right px-4 py-3 font-medium text-gray-600">
                      Precio
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600 hidden lg:table-cell">
                      Ubicación
                    </th>
                    <th className="text-right px-4 py-3 font-medium text-gray-600">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {properties.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        {p.images[0] ? (
                          <img
                            src={p.images[0]}
                            alt=""
                            className="w-16 h-12 object-cover rounded"
                          />
                        ) : (
                          <div className="w-16 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
                            Sin foto
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">
                          {p.title}
                        </div>
                        <div className="text-xs text-gray-500">{p.id}</div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800 capitalize">
                          {p.operation}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell capitalize text-gray-600">
                        {p.type}
                      </td>
                      <td className="px-4 py-3 text-right font-medium">
                        {formatPrice(p.price)}
                        {p.operation === "alquiler" && (
                          <span className="text-gray-400">/mes</span>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell text-gray-600">
                        {p.location.municipality}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => startEdit(p)}
                            className="text-amber-600 hover:text-amber-800 text-xs font-medium"
                          >
                            Editar
                          </button>
                          {deleteConfirm === p.id ? (
                            <span className="flex items-center gap-1">
                              <button
                                onClick={() => handleDelete(p.id)}
                                className="text-red-600 hover:text-red-800 text-xs font-bold"
                              >
                                Confirmar
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(null)}
                                className="text-gray-400 hover:text-gray-600 text-xs"
                              >
                                Cancelar
                              </button>
                            </span>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirm(p.id)}
                              className="text-red-500 hover:text-red-700 text-xs"
                            >
                              Eliminar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* --- SETTINGS VIEW --- */}
        {view === "settings" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Ajustes</h2>
              <button
                onClick={() => setView("list")}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Volver a propiedades
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-lg">
              <h3 className="text-base font-semibold text-gray-900 mb-4">
                Cambiar contraseña
              </h3>
              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className={labelClass}>Contraseña actual *</label>
                  <input
                    type="password"
                    required
                    value={currentPwd}
                    onChange={(e) => setCurrentPwd(e.target.value)}
                    className={inputClass}
                    placeholder="Introduce tu contraseña actual"
                  />
                </div>
                <div>
                  <label className={labelClass}>Nueva contraseña *</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPwd}
                    onChange={(e) => setNewPwd(e.target.value)}
                    className={inputClass}
                    placeholder="Mínimo 6 caracteres"
                  />
                </div>
                <div>
                  <label className={labelClass}>Confirmar nueva contraseña *</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPwd}
                    onChange={(e) => setConfirmPwd(e.target.value)}
                    className={inputClass}
                    placeholder="Repite la nueva contraseña"
                  />
                </div>
                {pwdMsg && (
                  <p
                    className={`text-sm ${
                      pwdError ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {pwdMsg}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={changingPwd}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-60"
                >
                  {changingPwd ? "Cambiando..." : "Cambiar contraseña"}
                </button>
              </form>
            </div>
          </>
        )}

        {/* --- CREATE / EDIT VIEW --- */}
        {(view === "create" || view === "edit") && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {view === "edit" ? "Editar propiedad" : "Nueva propiedad"}
              </h2>
              <button
                onClick={() => {
                  setView("list");
                  resetForm();
                  setEditingProperty(null);
                }}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                Cancelar
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6"
            >
              {/* Basic info */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Información básica
                </legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Título *</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                      placeholder="Ej: Piso reformado en el centro de Santa Cruz"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Operación *</label>
                    <select
                      value={form.operation}
                      onChange={(e) =>
                        setForm({ ...form, operation: e.target.value })
                      }
                      className={inputClass}
                    >
                      {OPERATIONS.map((op) => (
                        <option key={op.value} value={op.value}>
                          {op.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Tipo *</label>
                    <select
                      value={form.type}
                      onChange={(e) =>
                        setForm({ ...form, type: e.target.value })
                      }
                      className={inputClass}
                    >
                      {TYPES.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Precio (EUR) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      placeholder="189000"
                      className={inputClass}
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 text-sm text-gray-700 pb-2">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) =>
                          setForm({ ...form, featured: e.target.checked })
                        }
                        className="accent-amber-600"
                      />
                      Destacada (aparece en inicio)
                    </label>
                  </div>
                </div>
              </fieldset>

              {/* Location */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Ubicación
                </legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Municipio *</label>
                    <input
                      type="text"
                      required
                      value={form.municipality}
                      onChange={(e) =>
                        setForm({ ...form, municipality: e.target.value })
                      }
                      placeholder="Santa Cruz de Tenerife"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Isla</label>
                    <select
                      value={form.island}
                      onChange={(e) =>
                        setForm({ ...form, island: e.target.value })
                      }
                      className={inputClass}
                    >
                      {ISLANDS.map((i) => (
                        <option key={i} value={i}>
                          {i}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Dirección</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="Calle Bethencourt Alfonso, 24"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Latitud</label>
                    <input
                      type="text"
                      value={form.lat}
                      onChange={(e) =>
                        setForm({ ...form, lat: e.target.value })
                      }
                      placeholder="28.4698"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Longitud</label>
                    <input
                      type="text"
                      value={form.lng}
                      onChange={(e) =>
                        setForm({ ...form, lng: e.target.value })
                      }
                      placeholder="-16.2549"
                      className={inputClass}
                    />
                  </div>
                </div>
              </fieldset>

              {/* Features - Superficies */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Superficies y espacios
                </legend>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className={labelClass}>Habitaciones</label>
                    <input type="number" min="0" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Baños</label>
                    <input type="number" min="0" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Superficie (m²) *</label>
                    <input type="number" required min="0" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Sup. parcela (m²)</label>
                    <input type="number" min="0" value={form.plotArea} onChange={(e) => setForm({ ...form, plotArea: e.target.value })} className={inputClass} />
                  </div>
                </div>
              </fieldset>

              {/* Features - Ubicación en edificio */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Ubicación en el edificio
                </legend>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className={labelClass}>Planta</label>
                    <select value={form.floor} onChange={(e) => setForm({ ...form, floor: e.target.value })} className={inputClass}>
                      <option value="">—</option>
                      <option value="Sótano">Sótano</option>
                      <option value="Bajo">Bajo</option>
                      <option value="Entreplanta">Entreplanta</option>
                      {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(n => (
                        <option key={n} value={`${n}º`}>{n}º</option>
                      ))}
                      <option value="Ático">Ático</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Escalera</label>
                    <input type="text" value={form.staircase} onChange={(e) => setForm({ ...form, staircase: e.target.value })} placeholder="Ej: A, B, 1" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Puerta</label>
                    <input type="text" value={form.door} onChange={(e) => setForm({ ...form, door: e.target.value })} placeholder="Ej: 1ª, A, Dcha" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Plantas edificio</label>
                    <input type="number" min="0" value={form.totalFloors} onChange={(e) => setForm({ ...form, totalFloors: e.target.value })} className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div>
                    <label className={labelClass}>Orientación</label>
                    <select value={form.orientation} onChange={(e) => setForm({ ...form, orientation: e.target.value })} className={inputClass}>
                      <option value="">—</option>
                      <option value="Norte">Norte</option>
                      <option value="Sur">Sur</option>
                      <option value="Este">Este</option>
                      <option value="Oeste">Oeste</option>
                      <option value="Norte-Sur">Norte-Sur</option>
                      <option value="Este-Oeste">Este-Oeste</option>
                      <option value="Noreste">Noreste</option>
                      <option value="Noroeste">Noroeste</option>
                      <option value="Sureste">Sureste</option>
                      <option value="Suroeste">Suroeste</option>
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input type="checkbox" checked={form.exterior} onChange={(e) => setForm({ ...form, exterior: e.target.checked })} className="accent-amber-600" />
                      Exterior
                    </label>
                  </div>
                </div>
              </fieldset>

              {/* Features - Estado */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Estado y certificaciones
                </legend>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className={labelClass}>Año construcción</label>
                    <input type="number" min="1800" max="2030" value={form.yearBuilt} onChange={(e) => setForm({ ...form, yearBuilt: e.target.value })} placeholder="Ej: 2005" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Estado</label>
                    <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} className={inputClass}>
                      <option value="">—</option>
                      <option value="Nuevo">Nuevo</option>
                      <option value="Casi nuevo">Casi nuevo</option>
                      <option value="Muy buen estado">Muy buen estado</option>
                      <option value="Buen estado">Buen estado</option>
                      <option value="A reformar">A reformar</option>
                      <option value="En construcción">En construcción</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Cert. energético</label>
                    <select value={form.energyCert} onChange={(e) => setForm({ ...form, energyCert: e.target.value })} className={inputClass}>
                      <option value="">—</option>
                      {["A","B","C","D","E","F","G"].map(l => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                      <option value="En trámite">En trámite</option>
                      <option value="Exento">Exento</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Amueblado</label>
                    <select value={form.furnished} onChange={(e) => setForm({ ...form, furnished: e.target.value })} className={inputClass}>
                      <option value="">—</option>
                      <option value="Amueblado">Amueblado</option>
                      <option value="Semi-amueblado">Semi-amueblado</option>
                      <option value="Sin amueblar">Sin amueblar</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div>
                    <label className={labelClass}>Gastos comunidad (€/mes)</label>
                    <input type="number" min="0" value={form.communityFees} onChange={(e) => setForm({ ...form, communityFees: e.target.value })} placeholder="Ej: 60" className={inputClass} />
                  </div>
                </div>
              </fieldset>

              {/* Features - Extras */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Extras y equipamiento
                </legend>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input type="checkbox" checked={form.garage} onChange={(e) => setForm({ ...form, garage: e.target.checked })} className="accent-amber-600" />
                      Garaje
                    </label>
                    {form.garage && (
                      <div className="mt-2">
                        <label className={labelClass}>Plazas garaje</label>
                        <input type="number" min="1" value={form.garageSpaces} onChange={(e) => setForm({ ...form, garageSpaces: e.target.value })} placeholder="1" className={inputClass} />
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-6">
                  {[
                    { key: "elevator", label: "Ascensor" },
                    { key: "terrace", label: "Terraza" },
                    { key: "balcony", label: "Balcón" },
                    { key: "pool", label: "Piscina" },
                    { key: "garden", label: "Jardín" },
                    { key: "airConditioning", label: "Aire acondicionado" },
                    { key: "heating", label: "Calefacción" },
                    { key: "storageRoom", label: "Trastero" },
                    { key: "builtInWardrobes", label: "Armarios empotrados" },
                  ].map((feat) => (
                    <label
                      key={feat.key}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <input
                        type="checkbox"
                        checked={form[feat.key as keyof typeof form] as boolean}
                        onChange={(e) => setForm({ ...form, [feat.key]: e.target.checked })}
                        className="accent-amber-600"
                      />
                      {feat.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Description */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Descripción
                </legend>
                <textarea
                  rows={5}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe la propiedad con detalle..."
                  className={inputClass}
                />
              </fieldset>

              {/* Images */}
              <fieldset>
                <legend className="text-base font-semibold text-gray-900 mb-4">
                  Imágenes
                </legend>

                {/* Image previews */}
                {form.images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                    {form.images.map((url, i) => (
                      <div key={i} className="relative group">
                        <img
                          src={url}
                          alt={`Imagen ${i + 1}`}
                          className="w-full h-24 object-cover rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(i)}
                          className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          X
                        </button>
                        {i === 0 && (
                          <span className="absolute bottom-1 left-1 bg-amber-600 text-white text-[10px] px-1.5 py-0.5 rounded">
                            Principal
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload button */}
                <label className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-lg cursor-pointer transition-colors text-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {uploadingImages ? "Subiendo..." : "Subir imágenes"}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                    disabled={uploadingImages || !form.title}
                  />
                </label>
                {!form.title && (
                  <p className="text-xs text-gray-400 mt-1">
                    Escribe el título primero para poder subir imágenes
                  </p>
                )}
              </fieldset>

              {/* Submit */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => {
                    setView("list");
                    resetForm();
                    setEditingProperty(null);
                  }}
                  className="px-5 py-2.5 text-sm text-gray-600 hover:text-gray-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-60"
                >
                  {saving
                    ? "Guardando..."
                    : view === "edit"
                    ? "Guardar cambios"
                    : "Crear propiedad"}
                </button>
              </div>
            </form>
          </>
        )}
      </main>
    </div>
  );
}
