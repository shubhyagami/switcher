import { onShutdown } from '@netlify/server';
import { setCloudServerGeo } from '../../geoip.js';
// Starts the relay: it listens on process.env.PORT and handles its own WebSocket upgrades
import { closeAllSockets } from '../../index.js';

// Matches the region in netlify.toml
setCloudServerGeo({
  ip: 'Netlify',
  city: 'Columbus',
  country: 'United States',
  countryCode: 'US',
  lat: 39.9612,
  lon: -82.9988,
  region: 'Ohio',
  isp: 'Netlify',
  address: 'Netlify Server, US East (Ohio), United States'
});

onShutdown(() => closeAllSockets());
