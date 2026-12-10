const test = require('node:test');
const assert = require('node:assert/strict');
const { matchesShelf, pageItems, formatAudio } = require('../web/listening');

test('album shelves combine genre, provider and the date added to this library', () => {
  const now = new Date(2026, 10, 27, 12);
  const recent = new Date(2026, 10, 5);
  const album = { date_added: recent.toISOString(), metadata: { genres: ['Jazz'] },
    provider_mappings: [{ provider_domain: 'jellyfin', provider_instance: 'jellyfin-123' }] };
  const rule = { genre: 'jazz', provider: 'Jellyfin', period: 'month' };
  assert.ok(matchesShelf(album, rule, now));
  assert.ok(matchesShelf({ ...album, date_added: null, timestamp_added: recent / 1000 }, rule, now));
  assert.ok(!matchesShelf(album, { ...rule, period: 'week' }, now));
  assert.ok(!matchesShelf(album, { ...rule, genre: 'Blues' }, now));
  assert.ok(!matchesShelf({ ...album, date_added: null }, rule, now));
});

test('playlist paging preserves order and repeated tracks across page boundaries', async () => {
  const rows = Array.from({ length: 415 }, (_, i) => i % 13);
  const offsets = [];
  const got = await pageItems('playlistTracks', {item_id: '4'}, async (name, args) => {
    assert.equal(name, 'playlistTracks');
    assert.equal(args.item_id, '4');
    offsets.push(args.offset);
    return rows.slice(args.offset, args.offset + args.limit);
  });
  assert.deepEqual(offsets, [0, 200, 400]);
  assert.deepEqual(got, rows);
});

test('audio format uses reported fields and converts Hz to kHz', () => {
  assert.equal(formatAudio({content_type: 'flac', sample_rate: 44100, bit_depth: 16, channels: 2}), 'FLAC · 44.1 kHz · 16-bit · 2 ch');
  assert.equal(formatAudio({}), '');
});
