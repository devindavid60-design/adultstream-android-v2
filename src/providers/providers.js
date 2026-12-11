export const providers = [
  // Mainstream video platforms
  { id: 'xvideos', name: 'XVideos', domain: 'xvideos.com', category: 'Mainstream' },
  { id: 'xhamster', name: 'xHamster', domain: 'xhamster.com', category: 'Mainstream' },
  { id: 'xnxx', name: 'XNXX', domain: 'xnxx.com', category: 'Mainstream' },
  { id: 'pornhub', name: 'Pornhub', domain: 'pornhub.com', category: 'Mainstream' },
  { id: 'redtube', name: 'RedTube', domain: 'redtube.com', category: 'Mainstream' },
  { id: 'youporn', name: 'YouPorn', domain: 'youporn.com', category: 'Mainstream' },
  { id: 'tube8', name: 'Tube8', domain: 'tube8.com', category: 'Mainstream' },
  { id: 'spankbang', name: 'SpankBang', domain: 'spankbang.com', category: 'Mainstream' },

  // Alternative video directories
  { id: 'tnaflix', name: 'TNAFlix', domain: 'tnaflix.com', category: 'Alternative' },
  { id: 'eporner', name: 'Eporner', domain: 'eporner.com', category: 'Alternative' },
  { id: 'beeg', name: 'Beeg', domain: 'beeg.com', category: 'Alternative' },
  { id: 'porntrex', name: 'PornTrex', domain: 'porntrex.com', category: 'Alternative' },
  { id: 'motherless', name: 'Motherless', domain: 'motherless.com', category: 'Alternative' },
  { id: 'iporn', name: 'iPorn', domain: 'iporn.com', category: 'Alternative' },

  // LGBTQ+ platforms
  { id: 'lesbify', name: 'Lesbify', domain: 'lesbify.com', category: 'LGBTQ+' },
  { id: 'men', name: 'Men.com', domain: 'men.com', category: 'LGBTQ+' },

  // Creator and subscription platforms
  { id: 'onlyfans', name: 'OnlyFans', domain: 'onlyfans.com', category: 'Creators' },
  { id: 'fansly', name: 'Fansly', domain: 'fansly.com', category: 'Creators' },
  { id: 'manyvids', name: 'ManyVids', domain: 'manyvids.com', category: 'Creators' },
  { id: 'clips4sale', name: 'Clips4Sale', domain: 'clips4sale.com', category: 'Creators' },
  { id: 'loyalfans', name: 'LoyalFans', domain: 'loyalfans.com', category: 'Creators' },
  { id: 'justforfans', name: 'JustFor.Fans', domain: 'justfor.fans', category: 'Creators' },
  { id: 'iwantclips', name: 'iWantClips', domain: 'iwantclips.com', category: 'Creators' },
  { id: 'modelhub', name: 'ModelHub', domain: 'modelhub.com', category: 'Creators' },

  // Studio and premium platforms
  { id: 'bellesa', name: 'Bellesa', domain: 'bellesa.co', category: 'Premium' },
  { id: 'adulttime', name: 'Adult Time', domain: 'adulttime.com', category: 'Premium' },
  { id: 'brazzers', name: 'Brazzers', domain: 'brazzers.com', category: 'Premium' },
  { id: 'realitykings', name: 'Reality Kings', domain: 'realitykings.com', category: 'Premium' },
  { id: 'naughtyamerica', name: 'Naughty America', domain: 'naughtyamerica.com', category: 'Premium' },
  { id: 'digitalplayground', name: 'Digital Playground', domain: 'digitalplayground.com', category: 'Premium' }
];

export function getProvider(id) {
  return providers.find(provider => provider.id === id) ?? null;
}

export function getSearchUrl(provider, query) {
  const search = new URL('https://www.google.com/search');

  search.searchParams.set('q', `site:${provider.domain} ${query}`);

  return search.toString();
}
