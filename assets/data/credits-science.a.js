/* Science chapters 1 to 4: where every picture, video and icon came from, and its licence. */

/* ---- Photos and diagrams from Wikimedia Commons ---- */
G6.credit({ file: 'media/science/a/campfire.webp', title: 'Bonfire, resized',
  author: 'cat\'s_101 from Japan', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Bonfire.jpg' });
G6.credit({ file: 'media/science/a/candle-flame.webp', title: 'Candle flame, resized',
  author: 'Jon Sullivan', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Candle_flame_(1).jpg' });
G6.credit({ file: 'media/science/a/respiratory-system.webp', title: 'Respiratory system without labels, converted to WebP',
  author: 'Bibi Saint-Pol, Jmarchn (after LadyofHats)', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Respiratory_system_complete_no_labels.svg' });
G6.credit({ file: 'media/science/a/fish-gills.webp', title: 'Fish gills, resized',
  author: 'Krishna satya 333', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Fish_gills.jpg' });
G6.credit({ file: 'media/science/a/digestive-system.webp', title: 'Digestive system without labels, converted to WebP',
  author: 'Mariana Ruiz (LadyofHats), Jmarchn', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Digestive_system_without_labels.svg' });
G6.credit({ file: 'media/science/a/villus.webp', title: 'Intestinal villus, simplified; English labels removed, converted to WebP',
  author: 'Snow93', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Intestinal_villus_simplified.svg' });
G6.credit({ file: 'media/science/a/pulse.webp', title: 'Taking a radial pulse at the wrist, resized',
  author: 'U.S. Air Force, Staff Sgt. Jeanette Copeland', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Radial_pulse.jpg' });
G6.credit({ file: 'media/science/a/circulatory-system.webp', title: 'Circulatory system without labels, converted to WebP',
  author: 'Mariana Ruiz Villarreal (LadyofHats)', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Circulatory_System_no_tags.svg' });

/* ---- Made for this demo (drawn with code: Python, PIL; video encoded with ffmpeg) ---- */
[
  ['candle-jars.webp', 'Candle under three jars: closed, small gap, open at both ends'],
  ['gas-jars.webp', 'Candle flames in jars of oxygen, nitrogen and carbon dioxide'],
  ['limewater-jars.webp', 'Limewater after burning (milky) and in plain air (clear)'],
  ['breath-bags.webp', 'Limewater in a bag of room air and a bag of breathed-out air'],
  ['gas-exchange.webp', 'Gas exchange between an air sac (alveolus) and a blood vessel'],
  ['saliva-tubes.webp', 'Starch with saliva and starch with water after adding iodine'],
  ['circulation-loop.webp', 'The path of blood between the heart, the lungs and the body'],
  ['urinary-system.webp', 'Simple urinary system: kidneys, blood vessels, ureters and bladder'],
  ['body-map.webp', 'Simple map of the organs in the chest, the abdomen and the back'],
  ['candle-jar.mp4', 'Silent animation "A candle under a jar" (captions come from the lesson)'],
  ['candle-jar.webp', 'Poster: frame from the animation "A candle under a jar"']
].forEach(function (m) {
  G6.credit({ file: 'media/science/a/' + m[0], title: m[1] + ', drawn with code (Python, PIL)', author: 'Made for this demo', license: 'CC BY 4.0' });
});

/* ---- Icons: OpenMoji (https://openmoji.org), CC BY-SA 4.0 ---- */
[
  ['a-fire', '1F525', 'fire'], ['a-candle', '1F56F', 'candle'], ['a-warning', '26A0', 'warning'], ['a-lungs', '1FAC1', 'lungs'],
  ['a-heart', '1FAC0', 'anatomical heart'], ['a-blood', '1FA78', 'drop of blood'], ['a-bread', '1F35E', 'bread'], ['a-tooth', '1F9B7', 'tooth'],
  ['a-droplet', '1F4A7', 'droplet'], ['a-apple', '1F34E', 'red apple'], ['a-sponge', '1F9FD', 'sponge'], ['a-bone', '1F9B4', 'bone']
].forEach(function (i) {
  G6.credit({ file: 'assets/icons/science/' + i[0] + '.svg', title: 'OpenMoji "' + i[2] + '" (' + i[1] + ')',
    author: 'OpenMoji', license: 'CC BY-SA 4.0', url: 'https://openmoji.org/library/emoji-' + i[1] + '/' });
});
