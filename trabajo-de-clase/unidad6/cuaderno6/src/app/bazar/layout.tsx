import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "Bazar galáctico", template: "%s · Bazar galáctico" },
};

export default function BazarLayout({ children }: LayoutProps<"/bazar">) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Link href="/bazar" className="text-2xl font-extrabold">
        🛒 Bazar galáctico
      </Link>
      <div className="mt-6">{children}</div>
    </div>
  );
}
