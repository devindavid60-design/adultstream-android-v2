
export const providers = [
  {
    id: 'xvideos',
    name: 'XVideos',
    website: 'https://www.xvideos.com',
    domain: 'xvideos.com'
  },
  {
    id: 'xhamster',
    name: 'xHamster',
    website: 'https://xhamster.com',
    domain: 'xhamster.com'
  },
  {
    id: 'lesbify',
    name: 'Lesbify',
    website: 'https://www.lesbify.com',
    domain: 'lesbify.com'
  },
  {
    id: 'iporn',
    name: 'iPorn',
    website: 'https://www.iporn.com',
    domain: 'iporn.com'
  }
];

export function getProvider(id) {
  return providers.find(provider => provider.id === id) ?? null;
}

export function getSearchUrl(provider, query) {
  const search = new URL('https://www.google.com/search');

  search.searchParams.set(
    'q',
    `site:${provider.domain} ${query}`
  );

  return search.toString();
}
