import type { Collection, HistoryEntry, SavedSearch, SearchItem } from "./search-types";

// PHASE 1 DEVELOPMENT FIXTURES ONLY. These entries demonstrate result layouts;
// they are not retrieved, ranked, verified, or presented as live search results.
export const SAMPLE_ITEMS: SearchItem[] = [
  {
    id: "web-yosemite-guide", category: "all", title: "Yosemite National Park: Plan Your Visit",
    url: "https://www.nps.gov/yose/planyourvisit/index.htm", domain: "nps.gov",
    snippet: "Explore sample guidance for planning a park visit, from seasonal access and reservations to trails, accessibility, and safety.",
    tags: ["national parks", "yosemite", "travel", "outdoors"], language: "en", region: "us", content: "guide", ageDays: 4, publishedAt: "Dec 15, 2026", source: "National Park Service",
  },
  {
    id: "web-park-list", category: "all", title: "Find a National Park by State or Interest",
    url: "https://www.nps.gov/findapark/index.htm", domain: "nps.gov",
    snippet: "A sample discovery result for browsing parks by location, landscape, activity, and historical theme.",
    tags: ["national parks", "park finder", "travel"], language: "en", region: "us", content: "reference", ageDays: 18, publishedAt: "Dec 1, 2026", source: "National Park Service",
  },
  {
    id: "web-leave-no-trace", category: "all", title: "The Seven Principles of Leave No Trace",
    url: "https://lnt.org/why/7-principles/", domain: "lnt.org",
    snippet: "An example reference explaining practical ways to minimize impact while enjoying trails, campsites, and wild places.",
    tags: ["national parks", "camping", "conservation", "outdoors"], language: "en", region: "global", content: "guide", ageDays: 48, publishedAt: "Nov 1, 2026", source: "Leave No Trace",
  },
  {
    id: "web-yellowstone", category: "all", title: "Yellowstone: Geysers, Wildlife, and Seasonal Travel",
    url: "https://www.nps.gov/yell/index.htm", domain: "nps.gov",
    snippet: "Sample destination information covering hydrothermal features, wildlife viewing, road conditions, and trip preparation.",
    tags: ["national parks", "yellowstone", "wildlife"], language: "en", region: "us", content: "guide", ageDays: 9, publishedAt: "Dec 10, 2026", source: "National Park Service",
  },
  {
    id: "web-conservation", category: "all", title: "Why Protected Landscapes Matter for Climate Resilience",
    url: "https://www.unep.org/resources", domain: "unep.org",
    snippet: "A development fixture representing an editorial overview of conservation, biodiversity, and climate science.",
    tags: ["national parks", "climate science", "conservation"], language: "en", region: "global", content: "reference", ageDays: 130, publishedAt: "Aug 11, 2026", source: "UN Environment Programme",
  },
  {
    id: "web-accessible-trails", category: "all", title: "A Practical Guide to Accessible Trail Planning",
    url: "https://www.nps.gov/subjects/accessibility/index.htm", domain: "nps.gov",
    snippet: "Sample advice for comparing trail grades, surfaces, facilities, and access information before an outdoor visit.",
    tags: ["national parks", "accessibility", "trails", "design systems"], language: "en", region: "us", content: "guide", ageDays: 220, publishedAt: "May 13, 2026", source: "National Park Service",
  },
  {
    id: "img-valley", category: "images", title: "Granite cliffs above a Yosemite valley meadow",
    url: "https://unsplash.com/s/photos/yosemite", domain: "unsplash.com", snippet: "Sample landscape photograph fixture with licensing details supplied by the future provider.",
    tags: ["national parks", "yosemite", "landscape"], language: "en", region: "us", content: "photograph", ageDays: 12,
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1200&q=85", imageAlt: "Mountain valley with granite cliffs and evergreen trees", width: 1200, height: 800, license: "Provider license required", source: "Unsplash sample",
  },
  {
    id: "img-arch", category: "images", title: "Delicate sandstone arch at sunrise",
    url: "https://unsplash.com/s/photos/arches-national-park", domain: "unsplash.com", snippet: "Sample desert landscape photograph fixture.",
    tags: ["national parks", "arches", "utah", "desert"], language: "en", region: "us", content: "photograph", ageDays: 24,
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85", imageAlt: "Sandstone formations beneath a blue sky", width: 1200, height: 900, license: "Provider license required", source: "Unsplash sample",
  },
  {
    id: "img-lake", category: "images", title: "Alpine lake beneath snow-dusted peaks",
    url: "https://unsplash.com/s/photos/banff", domain: "unsplash.com", snippet: "Sample mountain and lake photograph fixture.",
    tags: ["national parks", "banff", "lake", "mountains"], language: "en", region: "ca", content: "photograph", ageDays: 45,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85", imageAlt: "Still alpine lake surrounded by dramatic mountains", width: 1200, height: 800, license: "Provider license required", source: "Unsplash sample",
  },
  {
    id: "img-forest", category: "images", title: "Sunlight through an old-growth forest",
    url: "https://unsplash.com/s/photos/redwood-national-park", domain: "unsplash.com", snippet: "Sample forest photograph fixture.",
    tags: ["national parks", "redwoods", "forest"], language: "en", region: "us", content: "photograph", ageDays: 5,
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85", imageAlt: "Tall trees in a lush green forest", width: 1200, height: 1500, license: "Provider license required", source: "Unsplash sample",
  },
  {
    id: "img-canyon", category: "images", title: "Layered canyon walls in afternoon light",
    url: "https://unsplash.com/s/photos/grand-canyon", domain: "unsplash.com", snippet: "Sample canyon photograph fixture.",
    tags: ["national parks", "grand canyon", "arizona"], language: "en", region: "us", content: "photograph", ageDays: 70,
    image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1200&q=85", imageAlt: "Wide canyon landscape with layered red rock", width: 1200, height: 800, license: "Provider license required", source: "Unsplash sample",
  },
  {
    id: "img-bear", category: "images", title: "Brown bear beside a river",
    url: "https://unsplash.com/s/photos/katmai", domain: "unsplash.com", snippet: "Sample wildlife photograph fixture.",
    tags: ["national parks", "katmai", "wildlife", "bear"], language: "en", region: "us", content: "photograph", ageDays: 100,
    image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=1200&q=85", imageAlt: "Brown bear standing in a shallow river", width: 1200, height: 800, license: "Provider license required", source: "Unsplash sample",
  },
  {
    id: "img-night", category: "images", title: "Stars over a remote desert campsite",
    url: "https://unsplash.com/s/photos/joshua-tree-night", domain: "unsplash.com", snippet: "Sample night-sky photograph fixture.",
    tags: ["national parks", "joshua tree", "astronomy", "space exploration"], language: "en", region: "us", content: "photograph", ageDays: 16,
    image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1200&q=85", imageAlt: "The Milky Way above a dark desert landscape", width: 1200, height: 900, license: "Provider license required", source: "Unsplash sample",
  },
  {
    id: "img-map", category: "images", title: "Illustrated national park trail map",
    url: "https://www.nps.gov/carto/", domain: "nps.gov", snippet: "Sample illustrated map fixture; usage rights must be checked at the source.",
    tags: ["national parks", "maps", "trails"], language: "en", region: "us", content: "illustration", ageDays: 190,
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=85", imageAlt: "Paper map with a route and navigation tools", width: 1200, height: 800, license: "Check source terms", source: "NPS sample",
  },
  {
    id: "video-yosemite", category: "videos", title: "Yosemite: A Journey Through the Seasons",
    url: "https://www.youtube.com/results?search_query=yosemite+national+park", domain: "youtube.com", snippet: "Sample video result showing a destination film layout.",
    tags: ["national parks", "yosemite", "travel"], language: "en", region: "us", content: "long", ageDays: 14, publishedAt: "Dec 5, 2026", duration: "18:42", source: "Atlas Video Sample",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=900&q=80", imageAlt: "Yosemite valley",
  },
  {
    id: "video-wildlife", category: "videos", title: "How Wildlife Corridors Reconnect Habitats",
    url: "https://www.youtube.com/results?search_query=wildlife+corridors", domain: "youtube.com", snippet: "Sample explainer result with source and duration metadata.",
    tags: ["national parks", "wildlife", "climate science"], language: "en", region: "global", content: "short", ageDays: 3, publishedAt: "Dec 16, 2026", duration: "4:08", source: "Atlas Science Sample",
    image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=900&q=80", imageAlt: "A bear in its natural habitat",
  },
  {
    id: "video-trails", category: "videos", title: "Five Essentials for a Safer Day Hike",
    url: "https://www.youtube.com/results?search_query=day+hiking+safety", domain: "youtube.com", snippet: "Sample practical hiking video result.",
    tags: ["national parks", "hiking", "safety"], language: "en", region: "us", content: "short", ageDays: 31, publishedAt: "Nov 18, 2026", duration: "7:15", source: "Trail Notes Sample",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80", imageAlt: "Hikers walking through a mountain valley",
  },
  {
    id: "video-geology", category: "videos", title: "The Forces That Carved the Grand Canyon",
    url: "https://www.youtube.com/results?search_query=grand+canyon+geology", domain: "youtube.com", snippet: "Sample educational geology video result.",
    tags: ["national parks", "grand canyon", "geology"], language: "en", region: "us", content: "long", ageDays: 82, publishedAt: "Sep 28, 2026", duration: "24:10", source: "Earth Explained Sample",
    image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=900&q=80", imageAlt: "Grand Canyon rock formations",
  },
  {
    id: "video-stars", category: "videos", title: "A Beginner's Guide to Dark-Sky Parks",
    url: "https://www.youtube.com/results?search_query=dark+sky+national+parks", domain: "youtube.com", snippet: "Sample astronomy and travel video result.",
    tags: ["national parks", "stargazing", "space exploration"], language: "en", region: "global", content: "long", ageDays: 170, publishedAt: "Jul 2, 2026", duration: "12:56", source: "Night Sky Sample",
    image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=900&q=80", imageAlt: "Milky Way in a clear night sky",
  },
  {
    id: "news-access", category: "news", title: "National parks publish updated winter access guidance",
    url: "https://www.nps.gov/news.htm", domain: "nps.gov", snippet: "Development news fixture demonstrating publisher, headline, date, and article-link presentation.",
    tags: ["national parks", "winter", "travel"], language: "en", region: "us", content: "latest", ageDays: 0, publishedAt: "Dec 19, 2026 · 09:30 UTC", source: "Park Desk Sample",
  },
  {
    id: "news-conservation", category: "news", title: "New conservation partnerships focus on connected habitats",
    url: "https://www.unep.org/news-and-stories", domain: "unep.org", snippet: "Development news fixture about landscape conservation and biodiversity.",
    tags: ["national parks", "conservation", "climate science"], language: "en", region: "global", content: "latest", ageDays: 2, publishedAt: "Dec 17, 2026", source: "Environment Review Sample",
  },
  {
    id: "news-visitors", category: "news", title: "How parks are rethinking the visitor experience",
    url: "https://www.nps.gov/news.htm", domain: "nps.gov", snippet: "Sample analysis of reservations, accessibility, transit, and visitor education.",
    tags: ["national parks", "tourism", "accessibility"], language: "en", region: "us", content: "analysis", ageDays: 8, publishedAt: "Dec 11, 2026", source: "Public Lands Journal Sample",
  },
  {
    id: "news-fire", category: "news", title: "The changing science of forest fire management",
    url: "https://www.usgs.gov/news", domain: "usgs.gov", snippet: "Sample explanatory coverage of prescribed burns, ecology, and community planning.",
    tags: ["national parks", "wildfire", "climate science"], language: "en", region: "us", content: "analysis", ageDays: 45, publishedAt: "Nov 4, 2026", source: "Science Newswire Sample",
  },
  {
    id: "news-darksky", category: "news", title: "Communities collaborate to protect naturally dark skies",
    url: "https://darksky.org/news/", domain: "darksky.org", snippet: "Sample report on lighting policy and astrotourism around protected places.",
    tags: ["national parks", "astronomy", "space exploration"], language: "en", region: "global", content: "analysis", ageDays: 125, publishedAt: "Aug 16, 2026", source: "Night Environment Sample",
  },
  {
    id: "place-yosemite", category: "maps", title: "Yosemite National Park", url: "https://www.nps.gov/yose/index.htm", domain: "nps.gov",
    snippet: "Sample place details for a well-known Sierra Nevada park.", tags: ["national parks", "yosemite", "california"], language: "en", region: "us", content: "park", ageDays: 10,
    address: "Yosemite National Park, California", rating: "Sample rating 4.8", placeType: "National park",
  },
  {
    id: "place-zion", category: "maps", title: "Zion National Park", url: "https://www.nps.gov/zion/index.htm", domain: "nps.gov",
    snippet: "Sample place details for canyon trails and visitor information.", tags: ["national parks", "zion", "utah"], language: "en", region: "us", content: "park", ageDays: 20,
    address: "Springdale, Utah", rating: "Sample rating 4.8", placeType: "National park",
  },
  {
    id: "place-grand", category: "maps", title: "Grand Canyon South Rim", url: "https://www.nps.gov/grca/index.htm", domain: "nps.gov",
    snippet: "Sample place details for viewpoints and visitor services.", tags: ["national parks", "grand canyon", "arizona"], language: "en", region: "us", content: "landmark", ageDays: 35,
    address: "Grand Canyon Village, Arizona", rating: "Sample rating 4.9", placeType: "Scenic area",
  },
  {
    id: "place-visitor", category: "maps", title: "Yosemite Valley Visitor Center", url: "https://www.nps.gov/yose/planyourvisit/visitorcenters.htm", domain: "nps.gov",
    snippet: "Sample visitor-center listing with accessibility and directions controls.", tags: ["national parks", "yosemite", "visitor center"], language: "en", region: "us", content: "museum", ageDays: 15,
    address: "Yosemite Village, California", rating: "Hours unavailable in preview", placeType: "Visitor center",
  },
  {
    id: "place-glacier", category: "maps", title: "Glacier National Park", url: "https://www.nps.gov/glac/index.htm", domain: "nps.gov",
    snippet: "Sample place details for alpine roads, trails, and lakes.", tags: ["national parks", "glacier", "montana"], language: "en", region: "us", content: "park", ageDays: 62,
    address: "West Glacier, Montana", rating: "Sample rating 4.9", placeType: "National park",
  },
  {
    id: "shop-pass", category: "shopping", title: "America the Beautiful Annual Pass", url: "https://store.usgs.gov/recreational-passes", domain: "store.usgs.gov",
    snippet: "Sample product layout for an annual recreation pass.", tags: ["national parks", "pass", "travel"], language: "en", region: "us", content: "in-stock", ageDays: 4,
    price: "$80.00 sample price", merchant: "USGS Store sample", availability: "Availability not verified", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80", imageAlt: "Mountain landscape representing a parks pass",
  },
  {
    id: "shop-boots", category: "shopping", title: "All-Terrain Hiking Boots", url: "https://www.rei.com/c/hiking-boots", domain: "rei.com",
    snippet: "Sample product card for comparing hiking footwear.", tags: ["national parks", "hiking", "boots"], language: "en", region: "us", content: "in-stock", ageDays: 12,
    price: "$149.95 sample price", merchant: "Outdoor Outfitter sample", availability: "Preview availability", image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=700&q=80", imageAlt: "Hiking boots on a rocky trail",
  },
  {
    id: "shop-pack", category: "shopping", title: "Ventilated 28L Day Pack", url: "https://www.rei.com/c/day-packs", domain: "rei.com",
    snippet: "Sample product card for a day-hiking backpack.", tags: ["national parks", "hiking", "backpack"], language: "en", region: "us", content: "online", ageDays: 28,
    price: "$119.00 sample price", merchant: "Trail Supply sample", availability: "Online only · sample", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80", imageAlt: "A travel backpack",
  },
  {
    id: "shop-binoculars", category: "shopping", title: "Compact 8×32 Wildlife Binoculars", url: "https://www.bhphotovideo.com/c/browse/binoculars/ci/83", domain: "bhphotovideo.com",
    snippet: "Sample product card for wildlife viewing optics.", tags: ["national parks", "wildlife", "binoculars"], language: "en", region: "global", content: "online", ageDays: 52,
    price: "$189.00 sample price", merchant: "Optics House sample", availability: "Availability not verified", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80", imageAlt: "Optical equipment for outdoor viewing",
  },
  {
    id: "shop-guide", category: "shopping", title: "National Parks Field Notebook", url: "https://www.rei.com/c/books-and-maps", domain: "rei.com",
    snippet: "Sample product card for a trail journal and reference notebook.", tags: ["national parks", "books", "field guide"], language: "en", region: "us", content: "in-stock", ageDays: 90,
    price: "$24.00 sample price", merchant: "Field Notes sample", availability: "Preview availability", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=80", imageAlt: "Notebook and pencil on a wooden surface",
  },
  {
    id: "paper-protected", category: "scholar", title: "Protected areas and biodiversity outcomes: A sample review",
    url: "https://scholar.google.com/scholar?q=protected+areas+biodiversity", domain: "scholar.google.com",
    snippet: "Sample abstract describing a systematic review of conservation outcomes in protected landscapes.", tags: ["national parks", "biodiversity", "climate science"], language: "en", region: "global", content: "journal", ageDays: 35,
    authors: "A. Rivera, M. Chen, S. Okafor (sample authors)", publication: "Journal of Conservation Science sample", year: "2026", citations: 42,
  },
  {
    id: "paper-visitors", category: "scholar", title: "Visitor distribution and ecological pressure in national parks",
    url: "https://scholar.google.com/scholar?q=national+park+visitor+management", domain: "scholar.google.com",
    snippet: "Sample abstract examining visitor flow, transport choices, and ecological impact.", tags: ["national parks", "tourism", "ecology"], language: "en", region: "us", content: "journal", ageDays: 120,
    authors: "L. Foster, J. Patel (sample authors)", publication: "Environmental Management sample", year: "2025", citations: 87,
  },
  {
    id: "paper-fire", category: "scholar", title: "Fire regimes in a changing climate: Evidence from western forests",
    url: "https://scholar.google.com/scholar?q=fire+regimes+climate+western+forests", domain: "scholar.google.com",
    snippet: "Sample abstract about shifting wildfire patterns and adaptive land management.", tags: ["national parks", "wildfire", "climate science"], language: "en", region: "us", content: "report", ageDays: 260,
    authors: "N. Brooks et al. (sample authors)", publication: "Climate Research Report sample", year: "2025", citations: 156,
  },
  {
    id: "paper-access", category: "scholar", title: "Designing inclusive access to outdoor recreation",
    url: "https://scholar.google.com/scholar?q=accessible+outdoor+recreation", domain: "scholar.google.com",
    snippet: "Sample conference abstract on accessible infrastructure, information, and participatory design.", tags: ["national parks", "accessibility", "design systems"], language: "en", region: "global", content: "conference", ageDays: 400,
    authors: "R. Kim, E. García (sample authors)", publication: "Inclusive Design Proceedings sample", year: "2024", citations: 29,
  },
  {
    id: "paper-darksky", category: "scholar", title: "Artificial light at night around protected landscapes",
    url: "https://scholar.google.com/scholar?q=artificial+light+national+parks", domain: "scholar.google.com",
    snippet: "Sample abstract reviewing skyglow measurements and nocturnal ecosystem effects.", tags: ["national parks", "astronomy", "space exploration"], language: "en", region: "global", content: "journal", ageDays: 540,
    authors: "T. Nakamura, P. Singh (sample authors)", publication: "Night Environment Studies sample", year: "2024", citations: 64,
  },
  {
    id: "book-national", category: "books", title: "The National Parks: America's Best Idea",
    url: "https://openlibrary.org/search?q=The+National+Parks+America%27s+Best+Idea", domain: "openlibrary.org",
    snippet: "Sample book result for an illustrated history of the United States national parks.", tags: ["national parks", "history", "travel"], language: "en", region: "us", content: "print", ageDays: 900,
    authors: "Dayton Duncan, Ken Burns", publication: "Alfred A. Knopf", year: "2009", format: "Print · availability at source",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80", imageAlt: "An open book representing The National Parks",
  },
  {
    id: "book-wild", category: "books", title: "Wild: From Lost to Found on the Pacific Crest Trail",
    url: "https://openlibrary.org/search?q=Wild+Cheryl+Strayed", domain: "openlibrary.org",
    snippet: "Sample book result for a memoir set along the Pacific Crest Trail.", tags: ["national parks", "hiking", "memoir"], language: "en", region: "us", content: "ebook", ageDays: 1000,
    authors: "Cheryl Strayed", publication: "Alfred A. Knopf", year: "2012", format: "Ebook & print · check source",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80", imageAlt: "Books arranged on a shelf",
  },
  {
    id: "book-desert", category: "books", title: "Desert Solitaire",
    url: "https://openlibrary.org/search?q=Desert+Solitaire", domain: "openlibrary.org",
    snippet: "Sample book result for Edward Abbey's reflections on the desert Southwest.", tags: ["national parks", "desert", "nature writing"], language: "en", region: "us", content: "print", ageDays: 1200,
    authors: "Edward Abbey", publication: "McGraw-Hill", year: "1968", format: "Print · availability at source",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80", imageAlt: "Rows of books in a library",
  },
  {
    id: "book-trails", category: "books", title: "A Walk in the Woods",
    url: "https://openlibrary.org/search?q=A+Walk+in+the+Woods+Bill+Bryson", domain: "openlibrary.org",
    snippet: "Sample book result for a humorous account of hiking the Appalachian Trail.", tags: ["national parks", "hiking", "travel"], language: "en", region: "us", content: "ebook", ageDays: 1400,
    authors: "Bill Bryson", publication: "Broadway Books", year: "1998", format: "Ebook & print · check source",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80", imageAlt: "Open books on a library table",
  },
  {
    id: "book-trees", category: "books", title: "The Hidden Life of Trees",
    url: "https://openlibrary.org/search?q=The+Hidden+Life+of+Trees", domain: "openlibrary.org",
    snippet: "Sample book result exploring forests, ecology, and communication between trees.", tags: ["national parks", "forest", "climate science"], language: "en", region: "global", content: "ebook", ageDays: 800,
    authors: "Peter Wohlleben", publication: "Greystone Books", year: "2016", format: "Ebook & print · check source",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80", imageAlt: "Stack of books beside reading glasses",
  },
];

export const SAMPLE_SUGGESTIONS = [
  "national parks near me",
  "national parks conservation",
  "national parks accessible trails",
  "national parks in Utah",
  "national parks photography",
  "national parks field guide",
  "climate science explainer",
  "design systems accessibility",
  "space exploration news",
];

export const RELATED_SEARCHES = [
  "best national parks for hiking",
  "national park accessibility guide",
  "national parks by state",
  "national park wildlife safety",
  "dark sky national parks",
  "national park conservation",
];

export const SAMPLE_HISTORY: HistoryEntry[] = [
  { id: "history-1", query: "national parks accessible trails", category: "all", searchedAt: "2026-12-19T12:24:00Z" },
  { id: "history-2", query: "Yosemite landscape photography", category: "images", searchedAt: "2026-12-18T17:10:00Z" },
  { id: "history-3", query: "wildlife corridors explainer", category: "videos", searchedAt: "2026-12-15T09:45:00Z" },
  { id: "history-4", query: "protected areas biodiversity", category: "scholar", searchedAt: "2026-10-20T14:05:00Z" },
  { id: "history-5", query: "Desert Solitaire", category: "books", searchedAt: "2026-08-02T11:30:00Z" },
];

export const SAMPLE_SAVED_SEARCHES: SavedSearch[] = [
  { id: "saved-1", query: "national parks conservation", category: "all", savedAt: "2026-12-12T10:00:00Z" },
  { id: "saved-2", query: "protected areas biodiversity", category: "scholar", savedAt: "2026-12-10T15:30:00Z" },
];

export const SAMPLE_BOOKMARK_IDS = ["web-yosemite-guide", "img-lake", "book-national"];

export const SAMPLE_COLLECTIONS: Collection[] = [
  { id: "collection-1", name: "Park planning", description: "Guides, maps, and saved places for future trips.", itemIds: ["web-yosemite-guide", "place-yosemite"], color: "indigo" },
  { id: "collection-2", name: "Reading list", description: "Nature writing and protected-area research.", itemIds: ["book-national", "paper-protected"], color: "green" },
];
