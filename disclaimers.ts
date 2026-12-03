export const DEMO_DISCLAIMER_SHORT =
  'All figures on this screen are DEMO DATA — sample values created for the Meta Earth Hackathon 2026 prototype.';

export const DEMO_DISCLAIMER_MARKET =
  'Prices, balances, and history are DEMO DATA. No live market feed is connected.';

export const NOT_INTEGRATED_TITLE = 'Not integrated yet';

export function notIntegratedMessage(feature: string): string {
  return (
    `${feature} is not integrated in this prototype. ` +
    'This build contains no wallet connection, no live prices, and no blockchain transactions — ' +
    'only clearly labeled demo data. Real ME Network integration is planned and will only be ' +
    'announced once it has been built and tested on the actual ME Network.'
  );
}
