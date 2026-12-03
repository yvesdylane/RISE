export function Logo({ name = "RISE" }: { name?: string }) {
  return (
    <a className="logo" href="#top">
      <i aria-hidden="true" />
      {name}
    </a>
  );
}
