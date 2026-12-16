const photos = [
  ['微信图片_2026-12-16_155556_194.jpg', '向阳的日子', '在森林里享受阳光的郭耕蛋'],
  ['微信图片_2026-12-16_155600_083.jpg', '一路都有光', '走在阳光洒落的林间道路上'],
  ['微信图片_2026-12-16_155643_331.jpg', '把快乐收藏', '戴着黄色围巾站在圣诞树旁的郭耕蛋'],
  ['微信图片_2026-12-16_155615_395.jpg', '笑容是满分', '郭耕蛋捧着蛋糕微笑的生活照片'],
  ['微信图片_2026-12-16_155532_659.jpg', '晴朗的你', '站在蓝天草地间的郭耕蛋'],
  ...['155603_610','155621_835','155624_819','155627_531','155630_884','155646_203'].map((name, i) => [`微信图片_2026-12-16_${name}.jpg`, `生活的小美好 · ${i + 1}`, '郭耕蛋的生活照片'])
];
const gallery = document.querySelector('#gallery');
photos.forEach(([src, title, alt], index) => {
  const card = document.createElement('button');
  card.className = 'photo-card';
  card.setAttribute('aria-label', `放大查看：${title}，可左右切换全部 ${photos.length} 张照片`);
  card.innerHTML = `<img src="${src}" alt="${alt}" loading="lazy"><figcaption>${title}<span>${String(index + 1).padStart(2, '0')} / ${photos.length} ↗</span></figcaption>`;
  card.addEventListener('click', () => openPhoto(index));
  gallery.append(card);
});
const lightbox = document.querySelector('#lightbox');
let photoIndex = 0;
function showPhoto() {
  const [src, title, alt] = photos[photoIndex];
  document.querySelector('#lightbox-image').src = src;
  document.querySelector('#lightbox-image').alt = alt;
  document.querySelector('#lightbox-caption').textContent = `${title} · ${photoIndex + 1} / ${photos.length}`;
}
function openPhoto(index) { photoIndex = index; showPhoto(); lightbox.showModal(); document.body.style.overflow = 'hidden'; }
function changePhoto(offset) { photoIndex = (photoIndex + offset + photos.length) % photos.length; showPhoto(); }
lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.photo-prev').addEventListener('click', () => changePhoto(-1));
lightbox.querySelector('.photo-next').addEventListener('click', () => changePhoto(1));
lightbox.addEventListener('close', () => { document.body.style.overflow = ''; });
lightbox.addEventListener('click', event => { if (event.target === lightbox) { const r = lightbox.getBoundingClientRect(); if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) lightbox.close(); } });
document.addEventListener('keydown', event => { if (lightbox.open && event.key === 'ArrowLeft') changePhoto(-1); if (lightbox.open && event.key === 'ArrowRight') changePhoto(1); });
const fortunes = [
  ['稳稳发挥签', '你学过的，都在为你撑腰', '不用急着怀疑自己。认真读题，慢慢回想，给记忆一点点时间。'],
  ['向阳而生签', '明天，也会有光照着你', '就像照片里那片晴朗的天空。带上你的认真，也带上一点好心情。'],
  ['医学生专属签', '职业病考场，勇敢登场', '把复习时积攒的底气装进口袋。一道一道来，你有自己的节奏。'],
  ['轻装上阵签', '放下“万一”，写好“这一题”', '不必提前担心整张试卷。把注意力交给眼前，就是很好的开始。'],
  ['被偏爱签', '你的后援团，一直在线', '不管什么时候，都有人觉得你很棒。今天这份加油，全部属于你。'],
  ['快乐预订签', '考完以后，快乐见！', '好吃的、散步的风、舒服的一觉，都在等你。先认真赴约，再好好奖励自己。'],
  ['满满底气签', '你比想象中，更有力量', '走到这里已经很不容易。谢谢一直没放弃的自己，明天继续勇敢一点点。']
];
let lastFortune = -1;
document.querySelector('#draw').addEventListener('click', () => {
  let next; do { next = Math.floor(Math.random() * fortunes.length); } while (next === lastFortune);
  lastFortune = next;
  const [tag, title, message] = fortunes[next];
  document.querySelector('#fortune-tag').textContent = `✧ ${tag}`;
  document.querySelector('#fortune-title').textContent = title;
  document.querySelector('#fortune-text').textContent = message;
  document.querySelector('#draw').innerHTML = '再收一份好运 <span>↻</span>';
});
let breathTimer = null;
let breathStart = 0;
const breatheButton = document.querySelector('#breathe');
const breathCircle = document.querySelector('#breath-circle');
function stopBreathing(completed = false) {
  clearInterval(breathTimer); breathTimer = null;
  breathCircle.classList.remove('expand');
  document.querySelector('#breath-label').textContent = completed ? '你做得很好' : '呼——吸——';
  document.querySelector('#breath-count').textContent = completed ? '带着平静，继续向前' : '给自己 30 秒';
  document.querySelector('#breath-message').textContent = completed ? '肩膀松一点了吗？按自己的节奏来就好。' : '放松肩膀，暂时把“万一”放在一边。';
  breatheButton.innerHTML = completed ? '再放松一会儿 <span>♡</span>' : '开始 30 秒放松 <span>♡</span>';
}
function updateBreath() {
  const elapsed = (Date.now() - breathStart) / 1000;
  if (elapsed >= 30) { stopBreathing(true); return; }
  const inhale = elapsed % 10 < 4;
  breathCircle.classList.toggle('expand', inhale);
  document.querySelector('#breath-label').textContent = inhale ? '轻轻吸气' : '慢慢呼气';
  document.querySelector('#breath-count').textContent = `还剩 ${Math.ceil(30 - elapsed)} 秒`;
}
breatheButton.addEventListener('click', () => {
  if (breathTimer) { stopBreathing(); return; }
  breathStart = Date.now(); updateBreath();
  document.querySelector('#breath-message').textContent = '自然地呼吸，不用勉强，觉得不舒服随时停止。';
  breatheButton.innerHTML = '结束本次放松 <span>♡</span>';
  breathTimer = setInterval(updateBreath, 150);
});
const checks = [...document.querySelectorAll('.checklist input')];
try { const saved = JSON.parse(localStorage.getItem('gengdan-checklist') || '[]'); checks.forEach((input, i) => { input.checked = saved[i] === true; }); } catch {}
function updateChecks() {
  const count = checks.filter(input => input.checked).length;
  document.querySelector('#check-message').textContent = count === 4 ? '准备就绪！带上这份安心，出发吧。✳' : count ? `已经装好 ${count} / 4 份安心，慢慢来就好。♡` : '慢慢准备，从容出发。♡';
  try { localStorage.setItem('gengdan-checklist', JSON.stringify(checks.map(input => input.checked))); } catch {}
}
checks.forEach(input => input.addEventListener('change', updateChecks)); updateChecks();
let celebrationTimer;
document.querySelector('#cheer').addEventListener('click', () => {
  document.querySelector('#cheer-message').textContent = '加油已送达！郭耕蛋，你值得所有美好的祝福。♡';
  document.querySelectorAll('.confetti').forEach(piece => piece.remove());
  clearTimeout(celebrationTimer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 70; i++) {
      const piece = document.createElement('span'); piece.className = 'confetti';
      piece.style.cssText = `left:${Math.random() * 100}vw;width:${5 + Math.random() * 6}px;height:${7 + Math.random() * 8}px;background:${['#9cab70','#e4c66c','#e4a58d','#bdcfaa'][i % 4]};--drift:${Math.random() * 200 - 100}px;--duration:${2.5 + Math.random() * 2}s;animation-delay:${Math.random() * .4}s`;
      document.body.append(piece);
    }
    celebrationTimer = setTimeout(() => document.querySelectorAll('.confetti').forEach(piece => piece.remove()), 5000);
  }
});
const examSchedule = [
  { name: '老年病', date: '2026-12-10T18:30:00+08:00' },
  { name: '职业病', date: '2026-12-17T18:30:00+08:00' },
  { name: '急救', date: '2026-12-20T09:00:00+08:00' },
  { name: '康复', date: '2026-12-23T18:30:00+08:00' },
  { name: '医患沟通', date: '2026-12-25T18:30:00+08:00' },
  { name: '耳鼻喉', date: '2026-12-28T18:30:00+08:00' },
  { name: '专业外语', date: '2026-12-29T18:30:00+08:00' },
  { name: '眼科', date: '2026-12-30T18:30:00+08:00' },
  { name: '外科', date: '2027-01-04T09:30:00+08:00' },
  { name: '内科', date: '2027-01-07T09:30:00+08:00' },
  { name: '临床技能基本实践', date: '2027-01-13T09:30:00+08:00' }
];
function getExamState(now = new Date()) {
  const nextIndex = examSchedule.findIndex(exam => new Date(exam.date) > now);
  const dateKey = date => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
  const next = examSchedule[nextIndex];
  const dayLabel = next ? (dateKey(new Date(next.date)) === dateKey(now) ? '今天也要' : dateKey(new Date(next.date)) === dateKey(new Date(now.getTime() + 86400000)) ? '明天也要' : '每一程都要') : '每一天都要';
  return { nextIndex, next, dayLabel };
}
function updateSchedule() {
  const now = new Date();
  const { nextIndex, next, dayLabel } = getExamState(now);
  const formatTime = date => `${date.slice(0, 10).replaceAll('-', ' / ')} · ${date.slice(11, 16)}`;
  document.querySelector('#hero-day').textContent = dayLabel;
  document.querySelector('#exam-label').textContent = next ? '下一站的勇敢挑战' : '这一程，辛苦啦';
  document.querySelector('#exam-name').textContent = next ? next.name : '所有列出的考试均已到开考时间';
  document.querySelector('#exam-time').textContent = next ? formatTime(next.date) + '（北京时间）' : '好好休息，也好好奖励自己。';
  document.querySelector('#schedule-summary').textContent = next ? `下一站：${next.name} · ${formatTime(next.date)}。一道一道来，一场一场走，我们都在为你加油。` : '日程表上的开考时间都已经到过啦。这一路辛苦了，给认真走到这里的自己一个拥抱。';
  const list = document.querySelector('#schedule-list');
  list.replaceChildren();
  examSchedule.forEach((exam, index) => {
    const past = new Date(exam.date) <= now;
    const item = document.createElement('li');
    item.className = 'schedule-item' + (past ? ' past-exam' : index === nextIndex ? ' next-exam' : '');
    const status = document.createElement('span'); status.className = 'schedule-status'; status.textContent = past ? '时间已到 · 辛苦啦' : index === nextIndex ? '✳ 下一站 · 为你加油' : '接下来的旅程';
    const title = document.createElement('h3'); title.textContent = exam.name;
    const time = document.createElement('time'); time.dateTime = exam.date; time.textContent = formatTime(exam.date);
    const note = document.createElement('p'); note.textContent = past ? '每一步认真，都值得被看见。' : index === nextIndex ? '带好用品，确认考场，从容出发。' : '照顾好自己，按自己的节奏准备。';
    const number = document.createElement('span'); number.className = 'exam-number'; number.textContent = String(index + 1).padStart(2, '0'); number.setAttribute('aria-hidden', 'true');
    item.append(number, status, title, time, note); list.append(item);
  });
}
updateSchedule();
setInterval(updateSchedule, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateSchedule(); });
