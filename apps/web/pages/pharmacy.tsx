import { FormEvent, useEffect, useState } from "react";
import AppShell from "../components/AppShell";
import RequireAuth from "../components/RequireAuth";
import { HmsData, Medication, buildId, formatCurrency, loadHmsData, saveHmsData } from "../lib/hmsStore";

type MedicationForm = {
  sku: string;
  name: string;
  stock: string;
  reorderLevel: string;
  unitPrice: string;
};

const blankForm: MedicationForm = {
  sku: "",
  name: "",
  stock: "",
  reorderLevel: "",
  unitPrice: "",
};

export default function PharmacyPage() {
  const [data, setData] = useState<HmsData | null>(null);
  const [form, setForm] = useState<MedicationForm>(blankForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setData(loadHmsData());
  }, []);

  const saveMedication = (event: FormEvent) => {
    event.preventDefault();
    if (!data) return;
    setMessage("");

    const stock = Number(form.stock);
    const reorderLevel = Number(form.reorderLevel);
    const unitPrice = Number(form.unitPrice);

    if (!form.sku.trim() || !form.name.trim() || Number.isNaN(stock) || Number.isNaN(unitPrice)) {
      setMessage("SKU, name, stock, and unit price are required.");
      return;
    }

    const normalizedSku = form.sku.trim().toUpperCase();
    const existing = data.medications.find((item) => item.sku === normalizedSku);

    let nextMedications: Medication[];
    if (existing) {
      nextMedications = data.medications.map((item) =>
        item.sku === normalizedSku
          ? {
              ...item,
              name: form.name.trim(),
              stock,
              reorderLevel: Number.isNaN(reorderLevel) ? item.reorderLevel : reorderLevel,
              unitPrice,
              updatedAt: new Date().toISOString(),
            }
          : item,
      );
      setMessage("Medication updated.");
    } else {
      const nextMedication: Medication = {
        id: buildId("med"),
        sku: normalizedSku,
        name: form.name.trim(),
        stock,
        reorderLevel: Number.isNaN(reorderLevel) ? 10 : reorderLevel,
        unitPrice,
        updatedAt: new Date().toISOString(),
      };
      nextMedications = [nextMedication, ...data.medications];
      setMessage("Medication added.");
    }

    const nextData: HmsData = { ...data, medications: nextMedications };
    saveHmsData(nextData);
    setData(nextData);
    setForm(blankForm);
  };

  const adjustStock = (id: string, delta: number) => {
    if (!data) return;
    const nextData: HmsData = {
      ...data,
      medications: data.medications.map((medication) => {
        if (medication.id !== id) return medication;
        const nextStock = Math.max(0, medication.stock + delta);
        return { ...medication, stock: nextStock, updatedAt: new Date().toISOString() };
      }),
    };
    saveHmsData(nextData);
    setData(nextData);
  };

  return (
    <RequireAuth>
      <AppShell
        title="Pharmacy Inventory"
        subtitle="Maintain medication stock, detect low inventory, and support dispensing operations."
      >
        <div className="grid gap-4 lg:grid-cols-[0.95fr,1.05fr]">
          <section className="panel border-soft p-5">
            <p className="micro-label">Medication Catalog</p>
            <h3 className="brand-head mt-1 text-2xl">Add or update item</h3>

            <form onSubmit={saveMedication} className="mt-4 grid gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="input"
                  placeholder="SKU (e.g., RX-700)"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Medication name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  className="input"
                  placeholder="Stock"
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Reorder level"
                  type="number"
                  value={form.reorderLevel}
                  onChange={(e) => setForm({ ...form, reorderLevel: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Unit price"
                  type="number"
                  step="0.01"
                  value={form.unitPrice}
                  onChange={(e) => setForm({ ...form, unitPrice: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-primary">
                Save medication
              </button>
            </form>
            {message ? <p className="mt-3 text-sm font-semibold text-slate-700">{message}</p> : null}
          </section>

          <section className="panel border-soft p-5">
            <p className="micro-label">Inventory Board</p>
            <h3 className="brand-head mt-1 text-2xl">Stock and replenishment</h3>

            <div className="table-shell mt-4">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Name</th>
                    <th>Stock</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.medications ?? []).map((medication) => {
                    const low = medication.stock <= medication.reorderLevel;
                    return (
                      <tr key={medication.id}>
                        <td>{medication.sku}</td>
                        <td>{medication.name}</td>
                        <td>
                          <span className={`status-pill ${low ? "status-low" : "status-completed"}`}>
                            {medication.stock}
                          </span>
                        </td>
                        <td>{formatCurrency(medication.unitPrice)}</td>
                        <td>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              className="btn-outline"
                              onClick={() => adjustStock(medication.id, -1)}
                            >
                              Dispense 1
                            </button>
                            <button
                              type="button"
                              className="btn-outline"
                              onClick={() => adjustStock(medication.id, +10)}
                            >
                              Restock +10
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </AppShell>
    </RequireAuth>
  );
}
