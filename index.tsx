
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ConvexProvider, ConvexReactClient } from "convex/react";

/**
 * NOTE: Replace the URL below with your actual Convex Deployment URL 
 * from the Convex Dashboard (Settings > Deployment URL).
 * If your project name is 'health-app', it usually looks like 
 * https://your-unique-name-123.convex.cloud
 */
const CONVEX_URL = "https://happy-otter-123.convex.cloud";

const convex = new ConvexReactClient(CONVEX_URL);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ConvexProvider client={convex}>
      <App />
    </ConvexProvider>
  </React.StrictMode>
);
