import Link from "next/link";

export function Announcement() {
  return (
    <div className="bg-[#20201f] px-5 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-white">
      Complimentary design consultation · <Link className="underline underline-offset-4" href="/design-service">Book your session</Link>
    </div>
  );
}
