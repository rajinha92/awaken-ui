import Link from "next/link";
import { Segmented, segmentAttrs } from "awaken-ui";

export type SearchParams = Record<string, string | string[] | undefined>;

/** Builds a URL that keeps current query params and applies a patch (undefined removes). */
export function withParams(path: string, current: SearchParams, patch: Record<string, string | undefined>) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(current)) if (typeof v === "string") qs.set(k, v);
  for (const [k, v] of Object.entries(patch)) (v === undefined ? qs.delete(k) : qs.set(k, v));
  const s = qs.toString();
  return s ? `${path}?${s}` : path;
}

export function param(sp: SearchParams, key: string) {
  const v = sp[key];
  return typeof v === "string" ? v : undefined;
}

/** A segmented control whose items set one query param. The option with no value clears it. */
export function FilterLinks({
  path,
  name,
  label,
  options,
  searchParams,
}: {
  path: string;
  name: string;
  label: string;
  options: { value?: string; label: string }[];
  searchParams: SearchParams;
}) {
  const current = param(searchParams, name);
  return (
    <Segmented aria-label={label}>
      {options.map((o) => (
        <Link key={o.label} href={withParams(path, searchParams, { [name]: o.value })} scroll={false} {...segmentAttrs(current === o.value)}>
          {o.label}
        </Link>
      ))}
    </Segmented>
  );
}
