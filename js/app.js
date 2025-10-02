// 简单的演示数据
const items = [];
for (let i = 1; i <= 18; i++) {
  const h = 180 + Math.floor(Math.random() * 240);
  items.push({
    id: i,
    title: `旅行日记 - 第 ${i} 天`,
    desc: '这是一个示例文案，用于展示小红书风格的卡片布局。图片高度随机以模拟真实瀑布流效果。',
    img: `https://picsum.photos/400/${h}?random=${i}`,
    user: `用户_${(i % 6) + 1}`,
    avatar: `https://picsum.photos/40?random=${i+10}`,
    likes: Math.floor(Math.random() * 500)
  });
}

const PAGE_SIZE = 6;
let page = 0;

function createCard(item){
  const el = document.createElement('div');
  el.className = 'masonry-item';
  el.innerHTML = `
    <img src="${item.img}" alt="${item.title}" loading="lazy">
    <div class="meta">
      <div class="title">${item.title}</div>
      <div class="desc">${item.desc}</div>
    </div>
    <div class="footer">
      <div class="user"><img src="${item.avatar}" alt="avatar"/>${item.user}</div>
      <div class="stat">❤️ ${item.likes}</div>
    </div>`;
  return el;
}

function renderNext(){
  const container = document.getElementById('masonry');
  const start = page * PAGE_SIZE;
  const slice = items.slice(start, start + PAGE_SIZE);
  slice.forEach(it => container.appendChild(createCard(it)));
  page++;
  // hide load more if no more
  if (page * PAGE_SIZE >= items.length) {
    document.getElementById('loadMore').style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderNext();
  document.getElementById('loadMore').addEventListener('click', renderNext);

  // simple search filter (client-side)
  document.getElementById('searchInput').addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    const container = document.getElementById('masonry');
    container.innerHTML = '';
    if (!q) { page = 0; renderNext(); document.getElementById('loadMore').style.display = ''; return; }
    const filtered = items.filter(it => it.title.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || it.user.toLowerCase().includes(q));
    filtered.forEach(it => container.appendChild(createCard(it)));
    document.getElementById('loadMore').style.display = 'none';
  });
});
