-- ══════════════════════════════════════════════════════════════════
-- IMPERIAL TREASURES — catalog schema for Supabase
-- Run this once in the Supabase SQL Editor (Dashboard → SQL Editor).
-- Then set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your
-- environment — the site will switch to Supabase automatically.
-- ══════════════════════════════════════════════════════════════════

-- ── Products table ──────────────────────────────────────────────────
create table if not exists public.products (
  id           text primary key,
  slug         text not null unique,
  name         text not null,
  lineage      text,
  img          text not null,
  badge        text,
  alt          text not null default '',
  short        text not null default '',
  opening      text,
  worlds       jsonb,
  wear         jsonb,
  details      jsonb not null default '[]'::jsonb,
  colors       jsonb,
  colors_note  text,
  closing      text,
  availability text,
  lead_time    text,
  gallery      jsonb not null default '[]'::jsonb,
  position     integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists products_position_idx on public.products (position);

-- Row Level Security: the site talks to Supabase with the service-role
-- key, which bypasses RLS. Add a public read policy so the anon key also
-- works for reading the catalog if you prefer that setup:
alter table public.products enable row level security;

drop policy if exists "public read products" on public.products;
create policy "public read products"
  on public.products for select
  using (true);

-- ── Storage bucket for product images ───────────────────────────────
-- The admin desk uploads to this public bucket when Supabase is active.
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- ── Seed: the Imperial Register (matches the site's seed catalog) ───
insert into public.products
  (id, slug, name, lineage, img, badge, alt, short, opening, worlds, wear, details, colors, colors_note, closing, availability, lead_time, gallery, position)
values
  (
    'imperial-bolar', 'imperial-bolar', 'The Imperial Bolar / Top Hat',
    'Premium velvet — hand-finished bow', '/products/bolar-1.jpg', 'House Signature',
    'The Imperial Bolar premium velvet top hat in imperial red, held out on a gloved hand by a man wearing one',
    'Premium velvet Top Hat with hand-finished bow. For palace and boardroom.',
    'This is more than a hat. It is presence.',
    '{"kicker":"One masterpiece, two worlds.","delta":{"title":"In the Niger Delta — the Bolar","body":"Known as Bolar in the Niger Delta — the crown of kings and chiefs."},"world":{"title":"In the world — the Top Hat","body":"Known worldwide as the Top Hat — the symbol of luxury and class."}}',
    '{"heritage":{"title":"Wear it heritage","body":"With Etibo or Woko for weddings and chieftaincy ceremonies."},"corporate":{"title":"Wear it corporate","body":"With suits and tuxedos for galas and luxury events."}}',
    '[{"label":"Premium Velvet","note":"Deep-pile velvet, hand-cut and steamed to a soft lustre.","icon":"layers"},{"label":"Firm Structure","note":"Engineered to hold its line all evening — no slouch, no sag.","icon":"box"},{"label":"Hand-finished Bow","note":"The house bow, tied and stitched by hand at the atelier.","icon":"feather"},{"label":"Lightweight Comfort","note":"All presence, no weight — lined for long occasions.","icon":"ruler"}]',
    '[{"name":"Imperial Red","hex":"#b01e28"},{"name":"Royal Blue","hex":"#1d3fb8"},{"name":"Classic Black","hex":"#0e0e12"}]',
    'Pictured in Imperial Red, Royal Blue & Classic Black. Available in other colours on request.',
    'Crafted for Presence. Worn Worldwide.', 'Made to Order',
    'Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.',
    '[{"src":"/products/bolar-1.jpg","label":"Imperial Red","alt":"The Imperial Bolar in imperial red velvet with a hand-finished bow, held out on a gloved hand"},{"src":"/products/bolar-2.jpg","label":"Royal Blue","alt":"The Imperial Bolar in royal blue velvet with a black velvet bow, held out on a gloved hand"},{"src":"/products/bolar-3.jpg","label":"Classic Black","alt":"The Imperial Bolar in classic black velvet with a hand-finished bow, held out on a gloved hand"}]',
    1
  ),
  (
    'sovereign-ade', 'sovereign-ade', 'The Sovereign Adé',
    'Royal blue velvet — gold beadwork, amber finial', '/products/ade-sovereign.jpg', '1 of 1',
    'Royal blue velvet beaded crown with gold beadwork and an amber cross finial, resting on red velvet',
    'Royal blue velvet Adé with gold beadwork and an amber-cross finial. For the head that leads the room.',
    'Not every head wears a crown. Some are crowned.',
    '{"kicker":"One crown, two calendars.","delta":{"title":"In the Delta — the Adé","body":"The beaded crown of royalty — layered, hand-knotted, earned over generations."},"world":{"title":"In the world — the State Crown","body":"The universal silhouette of sovereignty, recognised in every room on earth."}}',
    '{"heritage":{"title":"Wear it heritage","body":"With agbada and coral beads at traditional engagements, homages and title-taking."},"corporate":{"title":"Wear it corporate","body":"With black tie at honours, galas and milestone celebrations."}}',
    '[{"label":"Hand-knotted Beadwork","note":"Thousands of crystals and beads, set one pass at a time.","icon":"gem"},{"label":"Velvet Crown Base","note":"Royal blue velvet, blocked and stitched for a firm crown.","icon":"layers"},{"label":"Amber-cross Finial","note":"The house finial — cast, faceted and set by hand.","icon":"star"},{"label":"Inner Drawstring Fit","note":"Adjusted to the wearer before it leaves the atelier.","icon":"ruler"}]',
    null,
    'Commissioned in other colourways on request.',
    'Crafted for Presence. Worn Worldwide.', 'Made to Order',
    'Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.',
    '[{"src":"/products/ade-sovereign.jpg","label":"The Register","alt":"Royal blue velvet beaded crown with gold beadwork and an amber cross finial, resting on red velvet"},{"src":"/products/gallery/sovereign-angle.png","label":"Three-quarter view","alt":"The Sovereign Adé seen from a three-quarter angle on red velvet under a warm spotlight"},{"src":"/products/gallery/sovereign-detail.png","label":"Beadwork, up close","alt":"Macro detail of the gold beadwork and amber cross finial on the Sovereign Adé"}]',
    2
  ),
  (
    'ivory-ancestor', 'ivory-ancestor', 'Ivory Ancestor Crown',
    'White beadwork — shell appliqué, ceremonial staff', '/products/ade-ancestor.jpg', '1 of 1',
    'White beaded royal crown with shell appliqué motifs and a matching beaded staff, displayed on fur',
    'White beadwork and shell appliqué with a ceremonial staff. For peace-making, memory and heritage days.',
    'White speaks first at every gathering of consequence.',
    '{"kicker":"One crown, two calendars.","delta":{"title":"In the Delta — the elder''s dome","body":"Worn when peace is made and ancestors are called — white beads, clean hands."},"world":{"title":"In the world — a living museum piece","body":"Shell and seed bead, composed like art and worn like history."}}',
    '{"heritage":{"title":"Wear it heritage","body":"With Etibo at peace-making, memorials and ancestral commemorations."},"corporate":{"title":"Wear it corporate","body":"With cream tailoring at cultural showcases and gallery openings."}}',
    '[{"label":"Shell Appliqué","note":"Cowries and cut shells, laid and set by hand into motifs.","icon":"shell"},{"label":"Hand-strung Beads","note":"Ivory seed beads on line — dense, even, unbroken.","icon":"hand"},{"label":"Ceremonial Staff","note":"The matching beaded staff accompanies the crown.","icon":"wand"},{"label":"Feather-light Build","note":"Structured for ceremony, weighted for comfort.","icon":"feather"}]',
    null,
    'Commissioned in other colourways on request.',
    'Crafted for Presence. Worn Worldwide.', 'Made to Order',
    'Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.',
    '[{"src":"/products/ade-ancestor.jpg","label":"The Register","alt":"White beaded royal crown with shell appliqué motifs and a matching beaded staff on fur"},{"src":"/products/gallery/ancestor-angle.png","label":"Three-quarter view","alt":"The Ivory Ancestor Crown seen from a three-quarter angle on dark fur"},{"src":"/products/gallery/ancestor-detail.png","label":"Beadwork, up close","alt":"Macro detail of the white seed beads and cowrie shell appliqué on the Ivory Ancestor Crown"}]',
    3
  ),
  (
    'coral-rite', 'coral-rite', 'Coral Rite Crown',
    'Coral-white shells — fur brim, openwork finial', '/products/ade-coral.jpg', 'Low stock',
    'White coral-beaded royal crown with an openwork finial and fur brim, photographed against the sky',
    'Shell-built crown with an openwork finial over a fur brim. For riverside rites and royal entrances.',
    'Built shell by shell, the way the rivers taught us.',
    '{"kicker":"One crown, two calendars.","delta":{"title":"In the Delta — the river rite","body":"Shells from the water, worn at the water — for homecomings and riverside ceremonies."},"world":{"title":"In the world — sculpture you can wear","body":"An openwork finial and fur brim that photograph like architecture."}}',
    '{"heritage":{"title":"Wear it heritage","body":"With Woko at river rites, weddings and homecoming ceremonies."},"corporate":{"title":"Wear it corporate","body":"With monochrome tailoring at premieres and private views."}}',
    '[{"label":"Openwork Shell Finial","note":"A crown upon the crown — cut shells in open composition.","icon":"shell"},{"label":"Fur Brim","note":"A soft halo of fur that frames the face in photographs.","icon":"cloud"},{"label":"Hand-set Shells","note":"Every shell placed, levelled and secured by hand.","icon":"hand"},{"label":"Structured but Light","note":"Holds its architecture without weighing on the wearer.","icon":"feather"}]',
    null,
    'Commissioned in other colourways on request.',
    'Crafted for Presence. Worn Worldwide.', 'Made to Order',
    'Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.',
    '[{"src":"/products/ade-coral.jpg","label":"The Register","alt":"White coral-beaded royal crown with an openwork finial and fur brim"},{"src":"/products/gallery/coral-angle.png","label":"Three-quarter view","alt":"The Coral Rite Crown seen from a three-quarter angle on a dark velvet pedestal"},{"src":"/products/gallery/coral-detail.png","label":"Beadwork, up close","alt":"Macro detail of the hand-set seashells and openwork finial on the Coral Rite Crown"}]',
    4
  ),
  (
    'crimson-regalia', 'crimson-regalia', 'Crimson Regalia Adé',
    'Crimson velvet — jewelled cross, crystal band', '/products/ade-crimson.jpg', '1 of 1',
    'Crimson velvet beaded crown with a jewelled cross, teardrop crystal and rhinestone band on black',
    'Crimson velvet Adé with a jewelled cross and crystal band. For the rooms that remember you.',
    'Red is not a colour. It is an announcement.',
    '{"kicker":"One crown, two calendars.","delta":{"title":"In the Delta — the chieftain''s red","body":"Crimson is the colour of title-taking — worn when a man''s name changes."},"world":{"title":"In the world — the red-carpet crown","body":"Crystal, gold and velvet that hold a camera flash without apology."}}',
    '{"heritage":{"title":"Wear it heritage","body":"With Etibo and coral beads at chieftaincy and cultural ceremonies."},"corporate":{"title":"Wear it corporate","body":"With dinner suits at galas, award nights and landmark birthdays."}}',
    '[{"label":"Jewelled Cross Face","note":"The house cross in cut crystal over crimson beads.","icon":"gem"},{"label":"Crystal Band","note":"A rhinestone band that catches light from every angle.","icon":"sparkles"},{"label":"Crimson Velvet Dome","note":"Deep red velvet, blocked firm and hand-finished.","icon":"crown"},{"label":"Comfort-lined Interior","note":"Lined and padded for hours of wear.","icon":"feather"}]',
    null,
    'Commissioned in other colourways on request.',
    'Crafted for Presence. Worn Worldwide.', 'Made to Order',
    'Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.',
    '[{"src":"/products/ade-crimson.jpg","label":"The Register","alt":"Crimson velvet beaded crown with a jewelled cross, teardrop crystal and rhinestone band on black"},{"src":"/products/gallery/crimson-angle.png","label":"Three-quarter view","alt":"The Crimson Regalia Adé seen from a three-quarter angle on black velvet"},{"src":"/products/gallery/crimson-detail.png","label":"Beadwork, up close","alt":"Macro detail of the jewelled crystal cross and rhinestone band on the Crimson Regalia Adé"}]',
    5
  ),
  (
    'jade-heirloom', 'jade-heirloom', 'Jade Heirloom Adé',
    'Pale jade beads — orb finial, beaded staff', '/products/ade-jade.jpg', 'New',
    'Pale jade beaded royal crown with an orb finial and beaded staff on a blue tasselled presentation chest',
    'Pale jade beadwork with an orb finial and matching staff. For houses building a legacy.',
    'Some pieces are bought. This one is inherited.',
    '{"kicker":"One crown, two calendars.","delta":{"title":"In the Delta — the house crown","body":"Made for the family strongroom — brought out at coronations and homages."},"world":{"title":"In the world — the heirloom","body":"A presentation chest, a staff, and a crown that outlives its first owner."}}',
    '{"heritage":{"title":"Wear it heritage","body":"With traditional regalia at coronations, homages and festivals."},"corporate":{"title":"Wear it corporate","body":"With tailoring at private dinners, launches and dedications."}}',
    '[{"label":"Pale Jade Beadwork","note":"Sea-foam beads, hand-strung in dense, even passes.","icon":"gem"},{"label":"Orb Finial","note":"The beaded orb — the house''s mark of continuity.","icon":"crown"},{"label":"Matching Beaded Staff","note":"A full-length staff in the same hand-strung jade.","icon":"wand"},{"label":"Presentation Chest","note":"A tasselled royal-blue chest for keeping and passing on.","icon":"package"}]',
    null,
    'Commissioned in other colourways on request.',
    'Crafted for Presence. Worn Worldwide.', 'Made to Order',
    'Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.',
    '[{"src":"/products/ade-jade.jpg","label":"The Register","alt":"Pale jade beaded royal crown with an orb finial and beaded staff on a blue presentation chest"},{"src":"/products/gallery/jade-angle.png","label":"Three-quarter view","alt":"The Jade Heirloom Adé seen from a three-quarter angle on its presentation chest"},{"src":"/products/gallery/jade-detail.png","label":"Macro detail","alt":"Macro detail of the pale jade seed beadwork and orb finial on the Jade Heirloom Adé"}]',
    6
  )
on conflict (id) do nothing;

-- ── Accessories table (Studs & Cuffs by Imperial Treasures) ───────────
create table if not exists public.accessories (
  id           text primary key,
  slug         text not null unique,
  name         text not null,
  line         text,
  img          text not null,
  badge        text,
  alt          text not null default '',
  short        text not null default '',
  opening      text,
  worlds       jsonb,
  wear         jsonb,
  details      jsonb not null default '[]'::jsonb,
  colors       jsonb,
  colors_note  text,
  closing      text,
  availability text,
  lead_time    text,
  gallery      jsonb not null default '[]'::jsonb,
  position     integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists accessories_position_idx on public.accessories (position);

alter table public.accessories enable row level security;

drop policy if exists "public read accessories" on public.accessories;
create policy "public read accessories"
  on public.accessories for select
  using (true);
