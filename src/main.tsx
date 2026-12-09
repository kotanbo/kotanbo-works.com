import { hydrateRoot } from 'react-dom/client';
import { App } from './app';
import type { SiteData } from './site-data';
import './styles/scss/main.scss';
import './styles/css/styles.css';
import 'react-responsive-carousel/lib/styles/carousel.css';

const data: SiteData = JSON.parse(document.getElementById('site-data')!.textContent!);
hydrateRoot(document.getElementById('root')!, <App data={data} />);
