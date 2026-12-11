export const providers = [
  {
    id: 'xvideos',
    name: 'XVideos',
    website: 'https://www.xvideos.com'
  },
  {
    id: 'xhamster',
    name: 'xHamster',
    website: 'https://xhamster.com'
  },
  {
    id: 'lesbify',
    name: 'Lesbify',
    website: 'https://www.lesbify.com'
  },
  {
    id: 'iporn',
    name: 'iPorn',
    website: 'https://www.iporn.com'
  }
];

// Provider integrations must use authorised APIs,
// approved embeds or permitted outbound links.
// No scraping or bypassing access restrictions.
export function getProvider(id) {
  return providers.find(provider => provider.id === id) ?? null;
}
