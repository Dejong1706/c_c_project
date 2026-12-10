"use client";
import { useState, useMemo } from "react";
import CalcShell from "../components/CalcShell";
import Field from "../components/Field";
import WasteSlider from "../components/WasteSlider";
import { ceilCount } from "../components/calcMath";

type UnitLen = "m" | "ft" | "cm" | "in";
const toM: Record<UnitLen, number> = { m: 1, ft: 0.3048, cm: 0.01, in: 0.0254 };
const TYPES = [
  "Slab / floor",
  "Wall",
  "Column / pier",
  "Footing (strip)",
  "Round column",
];

const YD3 = 0.764554857984; // m³ per cubic yard (0.9144³, exact)
// NRMCA CIP 31 (2023): truck mixer capacity varies between 8 and 12 yd³.
function truckLoads(m3: number): string {
  const yd3 = m3 / YD3;
  const fewest = ceilCount(yd3 / 12);
  const most = ceilCount(yd3 / 8);
  return fewest === most ? `${fewest}` : `${fewest}–${most}`;
}

export default function ConcreteCalc() {
  const [type, setType] = useState(0);
  const [length, setLength] = useState("");
  const [lenUnit, setLenUnit] = useState<UnitLen>("m");
  const [width, setWidth] = useState("");
  const [wUnit, setWUnit] = useState<UnitLen>("m");
  const [depth, setDepth] = useState("");
  const [dUnit, setDUnit] = useState<UnitLen>("m");
  const [diam, setDiam] = useState("");
  const [diamUnit, setDiamUnit] = useState<UnitLen>("m");
  const [waste, setWaste] = useState(10);

  const results = useMemo(() => {
    const L = (parseFloat(length) || 0) * toM[lenUnit];
    const W = (parseFloat(width) || 0) * toM[wUnit];
    const D = (parseFloat(depth) || 0) * toM[dUnit];
    const R = ((parseFloat(diam) || 0) / 2) * toM[diamUnit];
    const netVol = type === 4 ? Math.PI * R * R * D : L * W * D;
    const withWaste = netVol * (1 + waste / 100);
    return [
      {
        label: "Volume (net)",
        value: netVol > 0 ? netVol.toFixed(3) : "—",
        unit: "cubic meters (m³)",
        tier: 1 as const,
      },
      {
        label: `With ${waste}% waste`,
        value: withWaste > 0 ? withWaste.toFixed(3) : "—",
        unit: "m³",
        tier: 2 as const,
      },
      {
        label: "Cubic yards",
        value: withWaste > 0 ? (withWaste / YD3).toFixed(2) : "—",
        unit: "yd³",
        tier: 2 as const,
      },
      {
        label: "Ready-mix truck loads",
        value: withWaste > 0 ? truckLoads(withWaste) : "—",
        unit: "for trucks holding 8–12 yd³ (NRMCA)",
        tier: 3 as const,
      },
      {
        label: "Liters",
        value:
          withWaste > 0 ? Math.round(withWaste * 1000).toLocaleString() : "—",
        unit: "L",
        tier: 3 as const,
      },
    ];
  }, [
    length,
    lenUnit,
    width,
    wUnit,
    depth,
    dUnit,
    diam,
    diamUnit,
    waste,
    type,
  ]);

  const isRound = type === 4;
  const inputs = (
    <>
      {!isRound ? (
        <>
          <Field
            label="Length"
            id="length"
            value={length}
            onChange={setLength}
            placeholder="e.g. 5"
            units={["m", "ft", "cm", "in"]}
            selectedUnit={lenUnit}
            onUnitChange={(v) => setLenUnit(v as UnitLen)}
          />
          <Field
            label="Width"
            id="width"
            value={width}
            onChange={setWidth}
            placeholder="e.g. 4"
            units={["m", "ft", "cm", "in"]}
            selectedUnit={wUnit}
            onUnitChange={(v) => setWUnit(v as UnitLen)}
          />
        </>
      ) : (
        <Field
          label="Diameter"
          id="diam"
          value={diam}
          onChange={setDiam}
          placeholder="e.g. 0.5"
          units={["m", "ft", "cm", "in"]}
          selectedUnit={diamUnit}
          onUnitChange={(v) => setDiamUnit(v as UnitLen)}
        />
      )}
      <Field
        label={type === 0 ? "Thickness" : "Height / Depth"}
        id="depth"
        value={depth}
        onChange={setDepth}
        placeholder="e.g. 0.15"
        units={["m", "ft", "cm", "in"]}
        selectedUnit={dUnit}
        onUnitChange={(v) => setDUnit(v as UnitLen)}
      />
      <WasteSlider value={waste} onChange={setWaste} />
    </>
  );

  return (
    <CalcShell
      title="Concrete calculator"
      description="Calculate the volume of concrete needed for slabs, walls, columns, footings and round piers. Results include cubic yards and ready-mix truck count."
      types={TYPES}
      onTypeChange={setType}
      inputs={inputs}
      results={results}
      notice="Estimates are for material planning only. NRMCA (CIP 31) advises ordering 4–10% more than the volume from the plan dimensions; jobs that switch between slabs, footings and walls need a bigger allowance (CIP 8). Truck mixers hold 8–12 yd³ (about 6–9 m³) — ask your supplier for theirs. Consult an engineer for structural work."
      related={[
        {
          href: "/rebar-calculator",
          label: "Rebar calculator",
          desc: "Weight & bar count",
        },
        {
          href: "/concrete-bags",
          label: "Concrete bags",
          desc: "Bag count estimator",
        },
        {
          href: "/unit-converter",
          label: "Unit converter",
          desc: "m³ ↔ yd³ and more",
        },
      ]}
    />
  );
}
