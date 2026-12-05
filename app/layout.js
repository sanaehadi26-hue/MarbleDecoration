import "./globals.css";
export const metadata = {
  title: "Marble Decoration | L'art de la pierre naturelle",
  description: "Vasques, fontaines, hammams et créations en marbre naturel. Des pièces uniques et des projets sur mesure au Maroc."
};
export default function RootLayout({ children }) {
  return <html lang="fr"><body>{children}</body></html>;
}
