import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Void Survivor — Survive the Void', description: 'A fast-paced roguelite survival game. Fight endless waves, level up, unlock powerful upgrades, and defeat the Void Warden.' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
