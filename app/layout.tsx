import './globals.css';
export const metadata = { title:'MY 2026 — Laszlo Knoch', description:'From ideas to reality. / Ötletektől a valóságig.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body className="grain">{children}</body></html>; }
