import type { ReactNode } from "react";
import { Announcement } from "./Announcement";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: ReactNode }) {
  return <><Announcement /><Header /><main>{children}</main><Footer /></>;
}
