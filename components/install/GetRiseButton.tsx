"use client";

import { useInstall } from "./InstallProvider";

export function GetRiseButton({ label, className = "btn dark" }: { label: string; className?: string }) {
  const { install } = useInstall();
  return (
    <button type="button" className={className} onClick={() => void install()}>
      {label}
    </button>
  );
}
