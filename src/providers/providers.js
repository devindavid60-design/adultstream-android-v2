// Only configure embedUrl when a provider explicitly authorises embedding
// and supplies a stable embed URL. No providers are assumed to allow embedding.
export const providers = [
  { id: 'xvideos', name: 'XVideos', domain: 'xvideos.com', website: 'https://www.xvideos.com', category: 'Mainstream' },
  { id: 'xhamster', name: 'xHamster', domain: 'xhamster.com', website: 'https://xhamster.com', category: 'Mainstream' },
  { id: 'xnxx', name: 'XNXX', domain: 'xnxx.com', website: 'https://www.xnxx.com', category: 'Mainstream' },
  { id: 'pornhub', name: 'Pornhub', domain: 'pornhub.com', website: 'https://www.pornhub.com', category: 'Mainstream' },
  { id: 'redtube', name: 'RedTube', domain: 'redtube.com', website: 'https://www.redtube.com', category: 'Mainstream' },
  { id: 'youporn', name: 'YouPorn', domain: 'youporn.com', website: 'https://www.youporn.com', category: 'Mainstream' },
  { id: 'tube8', name: 'Tube8', domain: 'tube8.com', website: 'https://www.tube8.com', category: 'Mainstream' },
  { id: 'spankbang', name: 'SpankBang', domain: 'spankbang.com', website: 'https://spankbang.com', category: 'Mainstream' },
  { id: 'tnaflix', name: 'TNAFlix', domain: 'tnaflix.com', website: 'https://www.tnaflix.com', category: 'Alternative' },
  { id: 'eporner', name: 'Eporner', domain: 'eporner.com', website: 'https://www.eporner.com', category: 'Alternative' },
  { id: 'beeg', name: 'Beeg', domain: 'beeg.com', website: 'https://beeg.com', category: 'Alternative' },
  { id: 'porntrex', name: 'PornTrex', domain: 'porntrex.com', website: 'https://www.porntrex.com', category: 'Alternative' },
  { id: 'motherless', name: 'Motherless', domain: 'motherless.com', website: 'https://motherless.com', category: 'Alternative' },
  { id: 'iporn', name: 'iPorn', domain: 'iporn.com', website: 'https://www.iporn.com', category: 'Alternative' },
  { id: 'lesbify', name: 'Lesbify', domain: 'lesbify.com', website: 'https://www.lesbify.com', category: 'LGBTQ+' },
  { id: 'men', name: 'Men.com', domain: 'men.com', website: 'https://www.men.com', category: 'LGBTQ+' },
  { id: 'onlyfans', name: 'OnlyFans', domain: 'onlyfans.com', website: 'https://onlyfans.com', category: 'Creators' },
  { id: 'fansly', name: 'Fansly', domain: 'fansly.com', website: 'https://fansly.com', category: 'Creators' },
  { id: 'manyvids', name: 'ManyVids', domain: 'manyvids.com', website: 'https://www.manyvids.com', category: 'Creators' },
  { id: 'clips4sale', name: 'Clips4Sale', domain: 'clips4sale.com', website: 'https://www.clips4sale.com', category: 'Creators' },
  { id: 'loyalfans', name: 'LoyalFans', domain: 'loyalfans.com', website: 'https://www.loyalfans.com', category: 'Creators' },
  { id: 'justforfans', name: 'JustFor.Fans', domain: 'justfor.fans', website: 'https://justfor.fans', category: 'Creators' },
  { id: 'iwantclips', name: 'iWantClips', domain: 'iwantclips.com', website: 'https://www.iwantclips.com', category: 'Creators' },
  { id: 'modelhub', name: 'ModelHub', domain: 'modelhub.com', website: 'https://www.modelhub.com', category: 'Creators' },
  { id: 'bellesa', name: 'Bellesa', domain: 'bellesa.co', website: 'https://www.bellesa.co', category: 'Premium' },
  { id: 'adulttime', name: 'Adult Time', domain: 'adulttime.com', website: 'https://www.adulttime.com', category: 'Premium' },
  { id: 'brazzers', name: 'Brazzers', domain: 'brazzers.com', website: 'https://www.brazzers.com', category: 'Premium' },
  { id: 'realitykings', name: 'Reality Kings', domain: 'realitykings.com', website: 'https://www.realitykings.com', category: 'Premium' },
  { id: 'naughtyamerica', name: 'Naughty America', domain: 'naughtyamerica.com', website: 'https://www.naughtyamerica.com', category: 'Premium' },
  { id: 'digitalplayground', name: 'Digital Playground', domain: 'digitalplayground.com', website: 'https://www.digitalplayground.com', category: 'Premium' }
];

export function getProvider(id) {
  return providers.find(provider => provider.id === id) ?? null;
}

export function getSearchUrl(provider, query) {
  const search = new URL('https://www.google.com/search');
  search.searchParams.set('q', `site:${provider.domain} ${query}`);
  return search.toString();
}
