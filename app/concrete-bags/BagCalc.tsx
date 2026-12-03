"use client";
import { useState, useMemo } from "react";
import CalcShell from "../components/CalcShell";
import Field from "../components/Field";
import WasteSlider from "../components/WasteSlider";
import { ceilCount } from "../components/calcMath";

type UnitLen = "ft" | "m" | "in" | "cm";
const toFt: Record<UnitLen, number> = {
  ft: 1,
  m: 1 / 0.3048,
  in: 1 / 12,
  cm: 0.01 / 0.3048,
};

export default function BagCalc() {
  const [len, setLen] = useState("");
  const [lUnit, setLUnit] = useState<UnitLen>("ft");
  const [wid, setWid] = useState("");
  const [wUnit, setWUnit] = useState<UnitLen>("ft");
  const [dep, setDep] = useState("");
  const [dUnit, setDUnit] = useState<UnitLen>("in");
  const [waste, setWaste] = useState(10);

  const results = useMemo(() => {
    const L = (parseFloat(len) || 0) * toFt[lUnit];
    const W = (parseFloat(wid) || 0) * toFt[wUnit];
    const D = (parseFloat(dep) || 0) * toFt[dUnit];
    const yd3 = ((L * W * D) / 27) * (1 + waste / 100);
    return [
      {
        label: "80 lb bags",
        value: yd3 > 0 ? ceilCount(yd3 * 45) : "—",
        unit: "bags needed",
        tier: 1 as const,
      },
      {
        label: "60 lb bags",
        value: yd3 > 0 ? ceilCount(yd3 * 60) : "—",
        unit: "bags needed",
        tier: 2 as const,
      },
      {
        label: "40 lb bags",
        value: yd3 > 0 ? ceilCount(yd3 * 90) : "—",
        unit: "bags needed",
        tier: 2 as const,
      },
      {
        label: "Volume",
        value: yd3 > 0 ? yd3.toFixed(3) : "—",
        unit: "cubic yards (yd³)",
        tier: 3 as const,
      },
      {
        label: "Buffer",
        value: `${waste}%`,
        unit: "extra included",
        tier: 3 as const,
      },
    ];
  }, [len, lUnit, wid, wUnit, dep, dUnit, waste]);

  const inputs = (
    <>
      <Field
        label="Length"
        id="len"
        value={len}
        onChange={setLen}
        placeholder="e.g. 10"
        units={["ft", "m", "in", "cm"]}
        selectedUnit={lUnit}
        onUnitChange={(v) => setLUnit(v as UnitLen)}
      />
      <Field
        label="Width"
        id="wid"
        value={wid}
        onChange={setWid}
        placeholder="e.g. 10"
        units={["ft", "m", "in", "cm"]}
        selectedUnit={wUnit}
        onUnitChange={(v) => setWUnit(v as UnitLen)}
      />
      <Field
        label="Depth"
        id="dep"
        value={dep}
        onChange={setDep}
        placeholder="e.g. 4"
        units={["in", "ft", "cm", "m"]}
        selectedUnit={dUnit}
        onUnitChange={(v) => setDUnit(v as UnitLen)}
      />
      <WasteSlider value={waste} onChange={setWaste} label="Extra buffer" />
    </>
  );

  return (
    <CalcShell
      title="Concrete bag calculator"
      description="Calculate how many 40 lb, 60 lb and 80 lb bags of pre-mixed concrete you need for a rectangular slab, pad or footing."
      inputs={inputs}
      results={results}
      notice="Bag counts use the yields on the QUIKRETE Concrete Mix (No. 1101) data sheet: 0.30 ft³ per 40 lb, 0.45 ft³ per 60 lb and 0.60 ft³ per 80 lb bag (45 × 80 lb bags per cubic yard). Other products yield different amounts — check the yield printed on your bag. For round post holes, work out the volume first (π × radius² × depth)."
      related={[
        {
          href: "/concrete-calculator",
          label: "Concrete calculator",
          desc: "Volume in m³ & yd³",
        },
        {
          href: "/rebar-calculator",
          label: "Rebar calculator",
          desc: "Rebar weight",
        },
      ]}
    />
  );
}
