import Home from './home';
import RootLayout from './layout';
import type { SiteData } from './site-data';

export function App({ data }: { data: SiteData }) {
  return (
    <RootLayout>
      <Home {...data} />
    </RootLayout>
  );
}
