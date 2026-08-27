import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Aman Solar Energy — Integrated Solar Roof & Power Solutions',
    short_name: 'Aman Solar',
    description:
      'India premier integrated solar roofing system manufacturer. 250 km/h wind rated, 30% more power, PM Surya Ghar subsidy partner.',
    start_url: '/',
    display: 'standalone',
    background_color: '#04060f',
    theme_color: '#f59e0b',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
