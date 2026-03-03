import { useMemo, useState } from "react";

function toNum(raw: string) {
  const trimmed = raw.trim();
  if (trimmed === "") return 0;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : NaN;
}

function Power(base: number, exp: number) {
  let result = 1;

  if (exp > 0) {
    for (let i = 0; i < exp; i++) result *= base;
    return result;
  }

  if (exp < 0) {
    for (let i = 0; i < -exp; i++) result *= base;
    return 1 / result;
  }

  if (base === 0) return NaN;
  return 1;
}

export default function useCalculator() {
  const [aRaw, setARaw] = useState("");
  const [bRaw, setBRaw] = useState("");
  const [out, setOut] = useState<string>("—");
  const [outColor, setOutColor] = useState<string>("black");

  const a = useMemo(() => toNum(aRaw), [aRaw]);
  const b = useMemo(() => toNum(bRaw), [bRaw]);

  function show(value: number) {
    const text = String(value);
    setOut(text);
    setOutColor(value < 0 ? "red" : "black");
  }

  function clearAll() {
    setARaw("");
    setBRaw("");
    setOut("—");
    setOutColor("black");
  }

  function add() {
    show(a + b);
  }
  function sub() {
    show(a - b);
  }
  function mul() {
    show(a * b);
  }
  function div() {
    show(a / b);
  }
  function pow() {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      show(NaN);
      return;
    }
    show(Power(a, Math.trunc(b)));
  }

  return {
    aRaw,
    bRaw,
    setARaw,
    setBRaw,
    out,
    outColor,
    add,
    sub,
    mul,
    div,
    pow,
    clearAll,
  };
}