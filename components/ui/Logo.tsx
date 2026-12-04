import Image from "next/image";
import { brand } from "@/lib/site";

export function Logo({ name = "RISE" }: { name?: string }) {
  return (
    <a className="logo" href="#top">
      <Image src={brand.logo} alt="" width={34} height={34} priority />
      {name}
    </a>
  );
}
