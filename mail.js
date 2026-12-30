/* 우체통 연결 주소. 비어 있으면 우체통은 '준비 중'으로 나온다 */
const MAIL_API = 'https://script.google.com/macros/s/AKfycbxIIv2kjHsSas4s_GraNIldxDNLaM3xs77j5rHT7F-LJ6HmcQhdDVt49oeXROzoyi2a/exec';
const KINDS = ['건의', '오류 제보', '질문', '그냥 한마디'];
async function mail(action, data = {}) {
  let r; try { r = await (await fetch(MAIL_API, { method: 'POST', body: JSON.stringify({ action, ...data }) })).json(); } catch { throw Error('연결이 안 됐어요. 잠시 뒤에 다시 눌러 주세요.'); }
  if (!r.ok) throw Error(r.error || '문제가 생겼어요. 잠시 뒤에 다시 눌러 주세요.'); return r;
}
