// Constellation stick figures for the live sky map in the intro card.
// The stars themselves (positions and brightness) come live from the
// SpaceCatalog API (spacecatalog.org); this file only says which stars to
// join with lines. Each chain is a list of SpaceCatalog star IDs ("slugs"),
// and each neighboring pair in a chain gets a line.
export const CONSTELLATIONS = [
  // Orion
  ["betelgeuse", "meissa", "bellatrix"], // Betelgeuse – Meissa – Bellatrix
  ["betelgeuse", "alnitak", "saiph"], // Betelgeuse – Alnitak – Saiph
  ["bellatrix", "mintaka", "rigel"], // Bellatrix – Mintaka – Rigel
  ["mintaka", "alnilam", "alnitak"], // Mintaka – Alnilam – Alnitak
  // Big Dipper
  ["dubhe", "merak", "phecda", "megrez", "dubhe"], // Dubhe – Merak – Phecda – Megrez – Dubhe
  ["megrez", "alioth", "mizar", "alkaid"], // Megrez – Alioth – Mizar – Alkaid
  // Little Dipper
  ["polaris", "yildun", "hd-153751", "hd-142105", "kochab", "pherkad", "hd-148048", "hd-142105"], // Polaris – Yildun – Epsilon Ursae Minoris – Zeta Ursae Minoris – Kochab – Pherkad – Eta Ursae Minoris – Zeta Ursae Minoris
  // Cassiopeia
  ["caph", "schedar", "cih", "ruchbah", "segin"], // Caph – Schedar – Navi – Ruchbah – Segin
  // Cygnus
  ["deneb", "sadr", "albireo"], // Deneb – Sadr – Albireo
  ["aljanah", "sadr"], // Aljanah – Sadr
  // Lyra
  ["vega", "hd-173648", "sheliak", "sulafat", "hd-175588", "hd-173648"], // Vega – Zeta Lyrae – Sheliak – Sulafat – Delta Lyrae – Zeta Lyrae
  // Aquila
  ["tarazed", "altair", "alshain"], // Tarazed – Altair – Alshain
  ["okab", "altair", "hd-182640", "hd-177756"], // Okab – Altair – Delta Aquilae – Lambda Aquilae
  // Leo
  ["regulus", "hd-87737", "algieba", "adhafera", "ras-elased-australis", "rasalas"], // Regulus – Eta Leonis – Algieba – Adhafera – Ras Elased – Rasalas
  ["algieba", "zosma", "denebola", "chertan", "regulus"], // Algieba – Zosma – Denebola – Chertan – Regulus
  ["zosma", "chertan"], // Zosma – Chertan
  // Gemini
  ["castor", "mebsuta", "tejat"], // Castor – Mebsuta – Tejat
  ["pollux", "hd-62345"], // Pollux – Kappa Geminorum
  ["pollux", "wasat", "mekbuda", "alhena"], // Pollux – Wasat – Mekbuda – Alhena
  ["wasat", "alzirr"], // Wasat – Alzirr
  ["castor", "pollux"], // Castor – Pollux
  // Taurus
  ["elnath", "ain", "secunda-hyadum", "prima-hyadum", "aldebaran", "tianguan"], // Elnath – Ain – Delta Tauri – Al Hecka – Aldebaran – Zeta Tauri
  ["prima-hyadum", "hd-25204"], // Al Hecka – Lambda Tauri
  // Canis Major
  ["mirzam", "sirius", "wezen", "adhara", "furud"], // Mirzam – Sirius – Wezen – Adhara – Furud
  ["wezen", "aludra"], // Wezen – Aludra
  // Scorpius
  ["acrab", "dschubba", "fang"], // Acrab – Dschubba – Fang
  ["dschubba", "alniyat", "antares", "larawag", "xamidimura", "hd-155203", "sargas", "hd-161471", "hd-160578", "shaula", "shaula"], // Dschubba – Alniyat – Antares – Larawag – Xamidimura – Eta Scorpii – Sargas – Iota Scorpii – Girtab – Shaula – Lesath
  // Sagittarius (the Teapot)
  ["kaus-australis", "kaus-media", "kaus-borealis", "hd-173300", "nunki", "hd-177716", "ascella", "kaus-australis"], // Kaus Australis – Kaus Media – Kaus Borealis – Phi Sagittarii – Nunki – Tau Sagittarii – Ascella – Kaus Australis
  ["kaus-media", "alnasl", "kaus-australis"], // Kaus Media – Alnasl – Kaus Australis
  ["hd-173300", "kaus-media"], // Phi Sagittarii – Kaus Media
  ["ascella", "hd-173300"], // Ascella – Phi Sagittarii
  // Pegasus + Andromeda
  ["markab", "scheat", "alpheratz", "hd-3627", "mirach", "almach"], // Markab – Scheat – Alpheratz – Delta Andromedae – Mirach – Almach
  ["alpheratz", "markab"], // Alpheratz – Markab
  ["markab", "enif"], // Markab – Enif
  // Perseus
  ["hd-18925", "mirfak", "hd-22928", "hd-24760", "hd-24398"], // Gamma Persei – Mirfak – Delta Persei – Epsilon Persei – Menkib
  ["mirfak", "algol"], // Mirfak – Algol
  // Auriga
  ["capella", "menkalinan", "mahasim", "elnath", "hassaleh", "capella"], // Capella – Menkalinan – Mahasim – Elnath – Hassaleh – Capella
  ["capella", "almaaz"], // Capella – Almaaz
  // Boötes
  ["arcturus", "izar", "hd-135722", "nekkar", "seginus", "hd-127665", "arcturus"], // Arcturus – Izar – Delta Bootis – Nekkar – Seginus – Rho Bootis – Arcturus
  ["arcturus", "muphrid"], // Arcturus – Muphrid
  // Hercules
  ["hd-150680", "hd-150997", "hd-156283", "hd-153808", "hd-150680", "kornephoros"], // Zeta Herculis – Eta Herculis – Pi Herculis – Epsilon Herculis – Zeta Herculis – Kornephoros
  // Corvus
  ["gienah", "algorab", "kraz", "hd-105707", "gienah"], // Gienah – Algorab – Kraz – Minkar – Gienah
  ["hd-105707", "alchiba"], // Minkar – Alchiba
  // Virgo
  ["spica", "porrima", "minelauva", "vindemiatrix"], // Spica – Porrima – Delta Virginis – Vindemiatrix
  ["spica", "heze"], // Spica – Heze
  // Southern Cross
  ["acrux", "gacrux"], // Acrux – Gacrux
];

// Faint figure stars that aren't among the brightest stars the map downloads,
// so they're fetched one by one.
export const EXTRA_STARS = ["yildun","hd-153751","hd-142105","hd-148048","hd-173648","hd-175588"];
