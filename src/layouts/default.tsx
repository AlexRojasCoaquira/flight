import { Header } from "../components/layout/Header";
import type { ReactNode } from "react";

interface Default {
  children: ReactNode;
}
export function DefaultLayout({ children }: Default) {
  return (
    <>
      <Header />
      <div className="">{children}</div>
    </>
  );
}
