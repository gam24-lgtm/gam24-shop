{
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; }, m = document.getElementById('m');
let key = '', tab = '답할 것', L = [], store = null; try { store = localStorage; } catch { }
const hash = location.hash.match(/key=([\w-]+)/); try { key = hash ? hash[1] : store?.getItem('gam24key') || ''; if (hash) store?.setItem('gam24key', key); } catch { }
if (hash) history.replaceState(null, '', location.pathname); /* 열쇠가 주소창과 캡처에 남지 않게 지운다 */
const call = (a, d) => mail(a, { ...d, key }), chip = (t, on, fn) => { const b = el('button', { className: 'chip', textContent: t, onclick: fn }); b.setAttribute('aria-pressed', on); return b; };
const top = () => el('header', {}, ant(), el('div', {}, el('h1', { textContent: '주인 화면' }), MAIL_API ? el('p', { className: 'dimt', textContent: '갬24만 들어오는 곳' }) : el('p', { className: 'demo', textContent: '연습용이에요. 예시 쪽지에 답해 보세요. 저장되지는 않아요.' })));
const drafts = {}, busy = (b, t, f, err) => async () => { const o = b.textContent; b.disabled = true; b.textContent = t; err.textContent = ''; try { await f(); } catch (e) { err.textContent = e.message; b.disabled = false; b.textContent = o; } };
async function load() { m.replaceChildren(top(), el('p', { className: 'dimt', textContent: '가져오는 중' })); try { L = (await call('list')).list; draw(); } catch (e) { m.replaceChildren(top(), el('p', { className: 'err', textContent: e.message }), el('button', { textContent: '다시 해보기', onclick: load })); } }
function draw(msg) {
  const T = { '답할 것': x => !x.a, '답한 것': x => x.a, '전체': () => 1 }, l = L.filter(T[tab]);
  m.replaceChildren(top(), el('div', { className: 'row' }, ...Object.keys(T).map(k => chip(`${k} ${L.filter(T[k]).length}`, k === tab, () => { tab = k; draw(); }))), msg ? el('p', { className: 'ok', role: 'status', textContent: msg }) : '', ...l.length ? l.map(card) : [el('p', { className: 'dimt', textContent: '여기엔 쪽지가 없어요.' })]);
}
function card(x) {
  const c = el('article', { className: 'note' + (x.a ? ' done' : '') }, el('div', { className: 'nh' }, el('b', { textContent: x.kind }), el('span', { className: 'dimt', textContent: x.a ? (x.open ? '게시판에 공개됨' : '보낸 사람만 봄') : x.at ? new Date(x.at).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'short' }) : '새 쪽지' })), el('p', { textContent: x.text }));
  const err = el('p', { className: 'err', role: 'alert' }), foot = el('div', { className: 'row' });
  const del = el('button', { className: 'dim', textContent: '삭제', onclick: () => { const old = [...foot.childNodes], y = el('button', { className: 'un', textContent: '지우기' }); y.onclick = busy(y, '지우는 중', async () => { await call('remove', { id: x.id }); L = L.filter(k => k !== x); draw('지웠어요.'); }, err); foot.replaceChildren(el('span', { textContent: '정말 지울까요?' }), y, el('button', { className: 'dim', textContent: '취소', onclick: () => foot.replaceChildren(...old) })); } });
  const edit = () => {
    let open = x.a ? x.open : !x.secret; const ta = el('textarea', { rows: 3, maxLength: 1000, placeholder: '답변 쓰기', ariaLabel: '답변', value: drafts[x.id] ?? x.a }); ta.oninput = () => { drafts[x.id] = ta.value; err.textContent = ''; };
    const pub = el('div', { className: 'row', role: 'group', ariaLabel: '공개 범위' }), show = () => { const o = chip('게시판에 공개', open, () => { open = true; show(); }); o.disabled = !!x.secret; pub.replaceChildren(o, chip('보낸 사람만', !open, () => { open = false; show(); })); }; show();
    const b = el('button', { textContent: x.a ? '고치기' : '답변하기' }); b.onclick = busy(b, '보내는 중', async () => { const t = ta.value.trim(); if (!t) throw Error('답변을 먼저 써 주세요.'); await call('answer', { id: x.id, text: t, open }); x.a = t; x.open = open; delete drafts[x.id]; draw(open ? '답변을 게시판에 걸었어요.' : '답변했어요. 보낸 사람만 볼 수 있어요.'); }, err);
    foot.replaceChildren(b, del); return [ta, pub, x.secret ? el('p', { className: 'dimt', textContent: '보낸 사람이 혼자만 보고 싶대요. 그래서 공개는 못 해요.' }) : ''];
  };
  if (!x.a) c.append(...edit(), err, foot);
  else { const a = el('p', { className: 'ans', textContent: x.a }); foot.append(el('button', { className: 'dim', textContent: '답변 고치기', onclick: () => a.replaceWith(...edit()) }), del); c.append(a, err, foot); }
  return c;
}
if (MAIL_API && !key) m.replaceChildren(top(), el('p', { textContent: '메일에 있는 "답하기" 링크로 들어와 주세요.' })); else load();
}
