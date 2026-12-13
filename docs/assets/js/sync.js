// One writer per active account in this tab. Postgres rejects stale revisions.
(function () {
  'use strict';
  const P = window.Progress;
  let active = null;

  function status(text) {
    document.getElementById('sync-status').textContent = text;
  }

  function refresh() {
    window.dispatchEvent(new Event('progress-refresh'));
  }

  function schedule(delay = 0) {
    if (!active) return;
    clearTimeout(active.timer);
    active.timer = setTimeout(flush, delay);
  }

  async function exchange(state) {
    const { store, client, id } = state;
    for (let i = 0; i < 4; i++) {
      const { data: row, error } = await client.from('progress')
        .select('data,revision').eq('user_id', id).maybeSingle();
      if (error) throw error;
      if (state !== active) return;
      const local = store.get();
      const data = mergeProgress(row?.data || { lessons: {}, quizzes: {}, sections: {} }, local);
      const same = JSON.stringify(data) === JSON.stringify(local);
      // JSONB reorders object keys. Compare canonical snapshots before writing.
      if (!row || canonical(data) !== canonical(row.data)) {
        const table = client.from('progress');
        const request = row
          ? table.update({ data, revision: row.revision + 1, updated_at: new Date().toISOString() })
            .eq('user_id', id).eq('revision', row.revision)
          : table.insert({ user_id: id, data });
        const result = await request.select('revision').maybeSingle();
        if (result.error?.code === '23505') continue;
        if (result.error) throw result.error;
        if (!result.data) continue;
      }
      if (state !== active) return;
      // A lesson or quiz may have finished while the request was in flight.
      if (JSON.stringify(store.get()) !== JSON.stringify(local)) continue;
      if (!same) {
        store.replace(data);
        if (canonical(data) !== canonical(local)) refresh();
      }
      if (state.guest && JSON.stringify(P.guest.get()) === state.guest) P.guest.clear();
      state.guest = null;
      return;
    }
    throw new Error('Concurrent edits');
  }

  function canonical(data) {
    return JSON.stringify(data, (_, value) => value && typeof value === 'object' && !Array.isArray(value)
      ? Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]])) : value);
  }

  function flush() {
    const state = active;
    if (!state) return Promise.resolve(true);
    if (state.pending) return state.pending;
    clearTimeout(state.timer);
    state.pending = exchange(state).then(() => {
      if (active !== state) return false;
      state.delay = 2000;
      status('Synced');
      return true;
    }).catch(error => {
      if (active !== state) return false;
      status(!state.store.durable() ? 'Sync unavailable. Keep this tab open.'
        : error.code === 'PGRST205' ? 'Saved locally. Cloud setup is incomplete.'
        : 'Saved locally, will sync');
      schedule(state.delay);
      state.delay = Math.min(60000, state.delay * 2);
      return false;
    }).finally(() => { state.pending = null; });
    return state.pending;
  }

  function connect(client, id) {
    if (id === active?.id) return schedule();
    disconnect();
    const store = P.account(id, () => {
      status('Saving…');
      schedule(200);
    });
    const guest = P.guest.get();
    // Persist the merged snapshot before removing the legacy key.
    const saved = store.replace(mergeProgress(store.get(), guest));
    if (saved && store.durable()) P.guest.clear();
    active = { client, id, store, delay: 2000, guest: saved ? null : JSON.stringify(guest) };
    P.current = store;
    status('Syncing…');
    refresh();
    schedule();
  }

  function disconnect() {
    if (!active) return;
    clearTimeout(active.timer);
    active.store.clear();
    active = null;
    P.current = P.guest;
    status('');
    refresh();
  }

  window.addEventListener('focus', () => schedule());
  window.addEventListener('online', () => schedule());
  window.addEventListener('storage', event => {
    if (event.key === P.current.KEY && event.newValue) refresh();
  });
  window.StudySync = { connect, disconnect, flush };
})();
