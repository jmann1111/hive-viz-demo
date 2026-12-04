// Fictional field index. The generator has no inputs and reads no files.
import { writeFileSync } from 'node:fs';

const instruments = {
  Optics: 'spectrometer', Navigation: 'beacon', Materials: 'sample tray',
  Sound: 'hydrophone', Signals: 'receiver', Mapping: 'sonar array',
  Atmosphere: 'barometer', Robotics: 'glider', Tides: 'current meter',
  Habitat: 'shelter', Geology: 'core sampler', Biology: 'plankton net',
};
const stations = ['Glass Reef', 'Ember Shoal', 'Silver Shelf', 'Indigo Reach', 'Amber Trench', 'Moon Lagoon'];
const watches = [
  ['Dawn', 'marked the first return along the outer survey line'],
  ['Flood', 'tracked a rising current across the northern channel'],
  ['Slack', 'recorded a quiet interval between tidal fronts'],
  ['Ebb', 'followed the last pulse toward the open shelf'],
];
const nodes = [];
const slug = title => title.toLowerCase().replaceAll(' ', '-');
function addNote(title, folder, section, text) {
  const id = slug(title);
  const day = String(1 + nodes.length % 28).padStart(2, '0');
  const node = {
    id, title, folder, path: [folder, section, id + '.md'].filter(Boolean).join('/'),
    created: '2024-06-' + day, type: section ? 'observation' : 'field guide',
    tags: ['pelagic', folder.toLowerCase()], content: '# ' + title + '\n\n' + text, links: [],
  };
  nodes.push(node);
  return node;
}

const folders = Object.keys(instruments);
const guides = folders.map(folder => addNote(folder + ' field guide', folder, '',
  'The Pelagic Observatory compares readings from its ' + instruments[folder] +
  ' across six imaginary stations. Each station logs four watches per tide.'));
const records = folders.map(folder => stations.map(station => watches.map(([watch, observation]) =>
  addNote([station, folder, watch].join(' '), folder, station,
    'During the ' + watch.toLowerCase() + ' watch at ' + station + ', the ' +
    instruments[folder] + ' ' + observation + '.'))));

// Within a discipline, link nearby watches, stations and the guide. Across
// disciplines, join simultaneous observations at each station.
const edges = [];
function connect(from, to) {
  from.links.push(to.id);
  edges.push({ source: from.id, target: to.id });
}
for (const [f, guide] of guides.entries()) {
  const next = (f + 1) % folders.length;
  connect(guide, guides[next]);
  for (const s of stations.keys()) {
    for (const [w] of watches.entries()) {
      const note = records[f][s][w];
      connect(note, guide);
      connect(note, records[f][s][(w + 1) % watches.length]);
      connect(note, records[f][(s + 1) % stations.length][w]);
      connect(note, records[next][s][w]);
      if (w === 0) connect(note, guides[(f + s + 2) % folders.length]);
    }
  }
}
for (const node of nodes) {
  node.content += '\n\n## Related readings\n' + node.links.map(id => '- [[' + id + ']]').join('\n');
  node.wordCount = node.content.split(/\s+/).length;
}
const graph = { nodes, edges };
writeFileSync(new URL('../src/data/graph.json', import.meta.url), JSON.stringify(graph, null, 2) + '\n');
console.log(nodes.length + ' fictional notes, ' + edges.length + ' connections');
