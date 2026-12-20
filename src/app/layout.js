import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';
import { Big_Shoulders, Barlow, Doto } from 'next/font/google';
import './globals.css';

// Señalética de estadio para títulos, Barlow para lectura y Doto (matriz de puntos) solo para cifras de marcador.
const display = Big_Shoulders({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--ff-display',
  display: 'swap',
  adjustFontFallback: false, // Next no tiene métricas de respaldo para Big Shoulders
});

const body = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--ff-body',
  display: 'swap',
});

const led = Doto({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--ff-led',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'MiFutbolitoFc — Fútbol, Estadísticas y Minijuegos',
    template: '%s | MiFutbolitoFc'
  },
  description: 'Tu portal de fútbol con resultados en vivo, tablas de posiciones, equipos y jugadores. Compara estadísticas y diviértete con minijuegos.',
  keywords: ['fútbol', 'estadísticas', 'resultados', 'posiciones', 'minijuegos', 'champions league', 'premier league', 'la liga'],
  authors: [{ name: 'Jonathan Lozano' }],
  creator: 'Jonathan Lozano',
  openGraph: {
    title: 'MiFutbolitoFc — Fútbol, Estadísticas y Minijuegos',
    description: 'Resultados en vivo, posiciones y estadísticas detalladas de las 7 mejores ligas del mundo.',
    url: 'https://mifutbolitofc.vercel.app', // Update with actual domain if different
    siteName: 'MiFutbolitoFc',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MiFutbolitoFc — El Centro del Fútbol',
    description: 'Sigue a tu equipo favorito, compara jugadores y no te pierdas un solo resultado.',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${led.variable}`}>
      <body>
        <Navbar />
        <main style={{ paddingTop: 'var(--navbar-height)' }}>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
