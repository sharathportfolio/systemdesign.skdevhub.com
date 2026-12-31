"use client";
import CalculatorLayout from "./shared/CalculatorLayout";
import { calcs } from "./calculator-registry";
export default function CalculatorPage({ id }: { id: number }) {
  const definition = calcs[id];
  return definition ? <CalculatorLayout key={id} id={id} definition={definition} /> : null;
}
