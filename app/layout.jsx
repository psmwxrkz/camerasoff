import "./globals.css";

export const metadata = {
  title: "Site desativado",
  description:
    "Site desativado. Utilize a extensão de OCR disponibilizada em nossa pasta compartilhada (Disco G:).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
