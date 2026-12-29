import { hydrateRoot } from 'react-dom/client';
import { App } from './app';
import type { SiteData } from './site-data';
import './styles.css';

const data: SiteData = JSON.parse(document.getElementById('site-data')!.textContent!);
hydrateRoot(document.getElementById('root')!, <App data={data} />);
