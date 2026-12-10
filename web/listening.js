// Shared controls for the desktop renderer and the standalone web edition.
const DeckListening = (() => {
  function button(label, action, title = label) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.title = title;
    el.setAttribute('aria-label', title);
    el.addEventListener('click', event => { event.stopPropagation(); action(); });
    el.addEventListener('dblclick', event => event.stopPropagation());
    return el;
  }

  function ready(player) {
    return player && player.available !== false && player.enabled !== false && !player.needs_setup;
  }

  function matchesShelf(album, rule, now = new Date()) {
    const lower = value => String(value || '').trim().toLowerCase();
    const genres = [...(album.metadata?.genres || []), ...(album.genres || [])];
    if (rule.genre && !genres.some(g => lower(g.name || g) === lower(rule.genre))) return false;
    const providers = [album.provider, ...(album.provider_mappings || []).flatMap(p => [p.provider_domain, p.provider_instance])];
    if (rule.provider && !providers.some(p => lower(p) === lower(rule.provider))) return false;
    if (rule.period) {
      const raw = album.date_added || album.timestamp_added;
      const added = Number(raw) > 0 ? new Date(Number(raw) * (Number(raw) < 1e12 ? 1000 : 1)) : new Date(raw || NaN);
      const start = rule.period === 'month' ? new Date(now.getFullYear(), now.getMonth(), 1) : new Date(now.getTime() - 7 * 86400000);
      if (!(added >= start && added <= now)) return false;
    }
    return true;
  }

  async function pageItems(command, args, request, active = () => true) {
    const result = [];
    const size = 200;
    while (active()) {
      const page = await request(command, { ...args, limit: size, offset: result.length });
      if (!Array.isArray(page)) throw new Error('Music Assistant returned an unexpected listing.');
      for (const item of page) result.push(item);
      if (page.length < size) break;
    }
    return result;
  }

  function installDiagnostics(probe, audioStatus) {
    const get = id => document.getElementById(id);
    get('diagnose').onclick = async () => {
      get('diagnose').disabled = true;
      const out = get('diagnostics');
      out.textContent = 'Testing connection…';
      try {
        const input = {serverUrl: get('serverUrl').value.trim(), token: get('token').value.trim()};
        const result = await probe(input);
        out.textContent = ['Server — ' + result.server, 'Access token — ' + result.token,
          'Local Sendspin audio — ' + audioStatus(input.serverUrl)].join('\n');
      } catch (error) { out.textContent = error.message; }
      finally { get('diagnose').disabled = false; }
    };
  }

  function formatAudio(format) {
    if (!format) return '';
    return [String(format.content_type || '').toUpperCase(),
      format.sample_rate && (format.sample_rate / 1000) + ' kHz',
      format.bit_depth && format.bit_depth + '-bit',
      format.channels && format.channels + ' ch'].filter(Boolean).join(' · ');
  }

  function nowLinks({ current, live, credits, album, fields, browse, search, details }) {
    const item = current?.media_item || current;
    const albumRef = item?.album;
    const hasRef = ref => ref && (ref.uri || (ref.provider && ref.item_id != null));
    function link(field, entries) {
      const value = field.textContent;
      if (!entries.length) return;
      field.replaceChildren();
      entries.forEach(([label, action, hint], i) => {
        if (i) field.append(', ');
        const control = button(label || value, action, hint);
        control.className = 'metadata-link';
        field.append(control);
      });
    }
    if (!item) return;
    const named = (ref, type, name) => () => hasRef(ref)
      ? browse({ ...ref, name, media_type: type }) : search(type, name);
    if (item.media_type === 'radio') {
      if (live?.title) link(fields.title, [[null, () => search('track', live.title), 'Find this track']]);
      if (live?.artist) link(fields.artist, [[null, () => search('artist', live.artist), 'Find this artist']]);
      if (live?.album) link(fields.album, [[null, () => search('album', live.album), 'Find this album']]);
      return;
    }
    link(fields.title, [[null, () => details(item, current.streamdetails), 'Edition and audio details']]);
    link(fields.artist, credits.map(ref => [ref.name, named(ref, 'artist', ref.name), 'Browse ' + ref.name]));
    if (album) link(fields.album, [[album, named(albumRef, 'album', album), 'Browse ' + album]]);
  }

  function install({state, server, command, select, refresh, play, prepareOutput, showShelf, notify, formatPlayerName}) {
    const get = id => document.getElementById(id);
    const dialog = document.createElement('dialog');
    dialog.className = 'listening-dialog';
    dialog.setAttribute('aria-labelledby', 'listeningTitle');
    dialog.innerHTML = `<header><h2 id="listeningTitle"></h2><button type="button" aria-label="Close" id="listeningClose">Close</button></header>
      <div id="listeningBody"></div><p id="listeningStatus" role="status"></p>`;
    document.body.append(dialog);
    const body = get('listeningBody'), status = get('listeningStatus');
    let busy = false;
    let revision = 0;
    const close = () => dialog.close();
    get('listeningClose').onclick = close;
    dialog.addEventListener('close', () => { revision++; });
    dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });

    function view(title) {
      revision++;
      get('listeningTitle').textContent = title;
      body.replaceChildren();
      status.textContent = '';
      if (!dialog.open) dialog.showModal();
    }

    async function run(action) {
      if (busy) return;
      busy = body.inert = get('listeningClose').disabled = true;
      status.textContent = '';
      try { await action(); }
      catch (error) { status.textContent = error.message; }
      finally { busy = body.inert = get('listeningClose').disabled = false; }
    }

    function storageKey(type) {
      if (!server()) throw new Error('Connect to Music Assistant first.');
      return 'decksona.' + type + '.' + server();
    }
    function list(type) { return JSON.parse(localStorage.getItem(storageKey(type)) || '[]'); }
    function save(type, entries) { localStorage.setItem(storageKey(type), JSON.stringify(entries)); }
    function storeNamed(type, entry) {
      const entries = list(type);
      if (entries.some(e => e.name.toLowerCase() === entry.name.toLowerCase())) throw new Error('Choose a different name.');
      save(type, [...entries, entry]);
    }

    function savedRows(type, activate, rerender) {
      const entries = list(type);
      if (!entries.length) {
        const hint = document.createElement('p');
        hint.textContent = type === 'presets' ? 'Save a track, album, playlist, or radio station from its actions.' : 'No saved shelves yet. Use the filters below to create one.';
        body.append(hint);
      }
      for (const entry of entries) {
        const row = document.createElement('div');
        row.className = 'listening-entry';
        const open = button(entry.name, () => run(() => activate(entry)));
        if (type === 'presets') open.title = entry.sourceName + ' → ' + entry.outputName;
        row.append(open, button('Remove', () => run(() => {
          save(type, list(type).filter(e => e.name !== entry.name));
          rerender();
        }), 'Remove ' + entry.name));
        body.append(row);
      }
    }

    function presetEditor(item) {
      view('Save listening preset');
      const form = document.createElement('form');
      form.innerHTML = `<p id="presetSource"></p><label>Name<input name="name" required maxlength="80"></label>
        <label>Output<select name="output" required></select></label>
        <label>Starting volume (optional)<input name="volume" type="number" min="0" max="100" step="1" placeholder="Keep current volume"></label>
        <button>Save preset</button>`;
      body.append(form);
      get('presetSource').textContent = item.name;
      const output = form.elements.output;
      for (const p of state.players.filter(ready)) output.add(new Option(p.name || p.player_id, p.player_id));
      if ([...output.options].some(o => o.value === state.playerId)) output.value = state.playerId;
      form.elements.name.value = item.name || '';
      form.onsubmit = event => {
        event.preventDefault();
        run(() => {
          const name = form.elements.name.value.trim();
          if (!name) throw new Error('Enter a preset name.');
          storeNamed('presets', { name, uri: item.uri, sourceName: item.name, output: output.value,
            outputName: output.selectedOptions[0].text, volume: form.elements.volume.value === '' ? null : form.elements.volume.valueAsNumber });
          presets();
        });
      };
    }
    function presets() {
      view('Listening presets');
      savedRows('presets', async entry => {
        await prepareOutput(entry.output);
        const players = await command('players');
        const player = players.find(p => p.player_id === entry.output);
        if (!ready(player)) throw new Error('The saved output is unavailable.');
        if (entry.volume !== null) await command('volume', { player_id: entry.output, volume_level: entry.volume });
        await command('playMedia', { queue_id: entry.output, media: entry.uri, option: 'replace' });
        await select(entry.output);
        close();
        notify('Playing ' + entry.name);
      }, presets);
      const source = state.queue?.current_item?.media_item || state.queue?.current_item;
      if (source?.uri) body.append(button('Save current source', () => presetEditor(source)));
    }

    async function details(item, stream) {
      view('Edition and audio details');
      const generation = revision;
      function render(media) {
        const dl = document.createElement('dl');
        const field = (label, value) => {
          if (!value) return;
          const dt = document.createElement('dt'), dd = document.createElement('dd');
          dt.textContent = label; dd.textContent = value; dl.append(dt, dd);
        };
        field('Title', media.name);
        field('Album', media.album?.name || media.album_name);
        field('Edition', media.version || media.album?.version);
        field('Release year', media.year || media.album?.year || media.metadata?.release_date?.slice(0, 4));
        field('Currently streaming', formatAudio(stream?.audio_format));
        const mappings = media.provider_mappings || [];
        if (!mappings.length) field('Provider', media.provider);
        for (const mapping of mappings) {
          field(mapping.provider_instance || mapping.provider_domain || 'Provider', formatAudio(mapping.audio_format || mapping) || mapping.provider_domain || 'Format unavailable');
        }
        body.replaceChildren(dl);
      }
      render(item);
      if (!item.uri) return;
      try {
        const full = await command('itemByUri', { uri: item.uri });
        if (generation === revision && full?.name) render({...item, ...full});
      } catch { if (generation === revision) status.textContent = 'Showing available details from this item.'; }
    }

    function actions(item) {
      view(item.name || 'Playback actions');
      for (const [label, option] of [['Play now', 'replace'], ['Play next', 'next'], ['Add to queue', 'add']]) {
        body.append(button(label, () => { close(); play(item, option); }));
      }
      body.append(button('Edition and audio details', () => details(item)));
      body.append(button('Save as preset', () => presetEditor(item)));
    }

    function shelves() {
      view('Smart album shelves');
      const explanation = document.createElement('p');
      explanation.textContent = 'Save a named filter for albums by genre, music provider, or when they were added. Open a saved shelf to browse matching albums.';
      body.append(explanation);
      savedRows('shelves', async rule => { close(); await showShelf(rule); }, shelves);
      const form = document.createElement('form');
      form.innerHTML = `<label>Shelf name<input name="name" required maxlength="80"></label>
        <label>Genre<input name="genre" placeholder="Any genre"></label>
        <label>Music provider<input name="provider" placeholder="Any provider, e.g. Jellyfin"></label>
        <label>Added to library<select name="period"><option value="">Any time</option><option value="month">This month</option><option value="week">Last 7 days</option></select></label>
        <button>Save shelf</button>`;
      form.onsubmit = event => {
        event.preventDefault();
        run(() => {
          const rule = Object.fromEntries([...new FormData(form)].map(([k,v]) => [k, v.trim()]));
          if (!rule.name) throw new Error('Enter a shelf name.');
          storeNamed('shelves', rule);
          shelves();
        });
      };
      body.append(form);
    }

    async function rooms(selectedId = state.playerId) {
      view('Speaker group');
      const generation = revision;
      status.textContent = 'Loading speakers…';
      const load = () => command('players');
      const players = await load();
      if (revision !== generation || !dialog.open) return;
      const selected = players.find(p => p.player_id === selectedId);
      const leaderId = selected?.synced_to || selected?.active_group || selectedId;
      const leader = players.find(p => p.player_id === leaderId);
      if (!ready(leader)) throw new Error('Select an available output first.');
      const members = new Set([leaderId, ...(leader.group_members || [])]);
      const candidates = players.filter(p => ready(p) && (members.has(p.player_id) || leader.can_group_with?.includes(p.player_id)));
      const hasOther = candidates.some(p => p.player_id !== leaderId);
      status.textContent = hasOther ? '' : 'Music Assistant reports no compatible speakers for this output.';
      const title = document.createElement('p');
      title.textContent = 'Group leader · ' + (leader.name || leaderId);
      body.append(title);
      for (const p of candidates) {
        const id = p.player_id, member = members.has(id);
        const row = document.createElement('div');
        row.className = 'speaker-entry';
        const label = document.createElement('strong');
        label.textContent = formatPlayerName ? formatPlayerName(p) : p.name || id;
        row.append(label);
        if (id !== leaderId && !leader.static_group_members?.includes(id)) {
          row.append(button(member ? 'Leave group' : 'Join group', () => run(async () => {
            const fresh = await load();
            const current = fresh.find(x => x.player_id === leaderId);
            const eligible = member ? current?.group_members?.includes(id) && !current.static_group_members?.includes(id) : current?.can_group_with?.includes(id);
            if (ready(current) && ready(fresh.find(x => x.player_id === id)) && eligible) {
              await command('setMembers', { target_player: leaderId, [member ? 'player_ids_to_remove' : 'player_ids_to_add']: [id] });
            }
            await rooms(leaderId);
            await refresh();
          })));
        }
        if (member && Number.isFinite(p.volume_level)) {
          const volume = document.createElement('input');
          volume.type = 'range'; volume.min = 0; volume.max = 100; volume.value = p.volume_level;
          volume.setAttribute('aria-label', 'Volume for ' + label.textContent);
          volume.onchange = () => run(async () => {
            try { await command('volume', { player_id: id, volume_level: Number(volume.value) }); }
            finally { await rooms(leaderId); }
          });
          row.append(volume);
        }
        body.append(row);
      }
    }

    for (const [id, fn] of [['presetsOpen', presets], ['shelvesOpen', shelves], ['roomsOpen', rooms]]) {
      get(id).onclick = () => run(() => fn());
    }
    return {actions, presetEditor, details, moreButton: item => button('⋯', () => actions(item), 'Playback actions for ' + item.name)};
  }

  return { install, installDiagnostics, pageItems, matchesShelf, button, nowLinks, formatAudio };
})();

if (typeof module !== 'undefined') module.exports = DeckListening;
