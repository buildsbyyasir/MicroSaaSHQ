import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata:Metadata={title:"MicroSaaSHQ | Workspace",description:"A market research workspace for SaaS ideas, keywords, competitors, validation experiments, and decision records."};
export default function RootLayout({children}:Readonly<{children:ReactNode}>){return <html lang="en"><body>{children}</body></html>}
