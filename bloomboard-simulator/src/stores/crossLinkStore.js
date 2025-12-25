// Cross-linking store for managing connections between DJ mixes and journal blooms
// This would typically use Zustand or similar state management in a full implementation

// Sample linked data
const sampleLinks = [
  {
    mixId: 'mix-1',
    bloomId: 'bloom-1',
    createdAt: '2024-12-20T10:30:00Z',
  },
  {
    mixId: 'mix-2',
    bloomId: 'bloom-3',
    createdAt: '2024-12-18T15:00:00Z',
  },
];

// Sample mixes
export const sampleMixes = [
  {
    id: 'mix-1',
    name: 'Morning Flow',
    duration: '3:42',
    createdAt: '2024-12-20T10:00:00Z',
    tracks: ['Bloom Kick', 'Petal Snare', 'Garden Bass'],
    linkedBloomId: 'bloom-1',
  },
  {
    id: 'mix-2',
    name: 'Evening Calm',
    duration: '5:18',
    createdAt: '2024-12-18T14:30:00Z',
    tracks: ['Meadow Synth', 'Voice'],
    linkedBloomId: 'bloom-3',
  },
  {
    id: 'mix-3',
    name: 'Creative Burst',
    duration: '2:55',
    createdAt: '2024-12-15T16:00:00Z',
    tracks: ['Lotus Pad', 'Bloom Kick'],
    linkedBloomId: null,
  },
  {
    id: 'mix-4',
    name: 'Starlight Journey',
    duration: '4:22',
    createdAt: '2024-12-10T20:00:00Z',
    tracks: ['Petal Snare', 'Garden Bass', 'Meadow Synth'],
    linkedBloomId: null,
  },
];

// Sample blooms with links
export const sampleBlooms = [
  {
    id: 'bloom-1',
    content: 'What a beautiful morning session! The sounds flowed together like water finding its path. Created something truly magical today.',
    moods: ['joyful', 'peaceful'],
    tags: ['creativity', 'flow', 'music'],
    createdAt: '2024-12-20T10:30:00Z',
    linkedMixId: 'mix-1',
  },
  {
    id: 'bloom-2',
    content: 'Feeling reflective today. Sometimes the quietest moments hold the deepest truths.',
    moods: ['peaceful'],
    tags: ['reflection', 'quiet'],
    createdAt: '2024-12-19T08:00:00Z',
    linkedMixId: null,
  },
  {
    id: 'bloom-3',
    content: 'Evening calm descends. The mix I created tonight feels like a lullaby for the soul.',
    moods: ['peaceful', 'melancholy'],
    tags: ['evening', 'calm', 'music'],
    createdAt: '2024-12-18T15:00:00Z',
    linkedMixId: 'mix-2',
  },
];

// Cross-link utility functions
export const crossLinkUtils = {
  // Get linked bloom for a mix
  getLinkedBloom(mixId) {
    const mix = sampleMixes.find(m => m.id === mixId);
    if (!mix?.linkedBloomId) return null;
    return sampleBlooms.find(b => b.id === mix.linkedBloomId);
  },

  // Get linked mix for a bloom
  getLinkedMix(bloomId) {
    const bloom = sampleBlooms.find(b => b.id === bloomId);
    if (!bloom?.linkedMixId) return null;
    return sampleMixes.find(m => m.id === bloom.linkedMixId);
  },

  // Create a link between mix and bloom
  createLink(mixId, bloomId) {
    const mix = sampleMixes.find(m => m.id === mixId);
    const bloom = sampleBlooms.find(b => b.id === bloomId);
    
    if (mix) mix.linkedBloomId = bloomId;
    if (bloom) bloom.linkedMixId = mixId;
    
    sampleLinks.push({
      mixId,
      bloomId,
      createdAt: new Date().toISOString(),
    });
  },

  // Remove a link
  removeLink(mixId, bloomId) {
    const mix = sampleMixes.find(m => m.id === mixId);
    const bloom = sampleBlooms.find(b => b.id === bloomId);
    
    if (mix && mix.linkedBloomId === bloomId) mix.linkedBloomId = null;
    if (bloom && bloom.linkedMixId === mixId) bloom.linkedMixId = null;
    
    const linkIndex = sampleLinks.findIndex(
      l => l.mixId === mixId && l.bloomId === bloomId
    );
    if (linkIndex > -1) sampleLinks.splice(linkIndex, 1);
  },

  // Get all blooms with linked mixes
  getBlooomsWithMixes() {
    return sampleBlooms.filter(b => b.linkedMixId);
  },

  // Get all mixes with linked blooms
  getMixesWithBlooms() {
    return sampleMixes.filter(m => m.linkedBloomId);
  },

  // Get statistics
  getStats() {
    return {
      totalLinks: sampleLinks.length,
      mixesWithBlooms: sampleMixes.filter(m => m.linkedBloomId).length,
      bloomsWithMixes: sampleBlooms.filter(b => b.linkedMixId).length,
    };
  },

  // Get recent mixes for linking
  getRecentMixes(limit = 10) {
    return [...sampleMixes]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit);
  },
};

export default crossLinkUtils;

