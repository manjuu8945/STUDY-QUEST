// One consistent menu opens every activity as a separate screen.
shortcuts.innerHTML=`<button class="title-button" data-target="train" onclick="go('train')"><span>✦</span>レベリング</button><button class="title-button" data-target="boss" onclick="go('boss')"><span>♛</span>ボス</button><button class="title-button" data-target="dungeon" onclick="go('dungeon')"><span>⚔</span>周回</button><button class="title-button" data-target="achievements" onclick="go('achievements')"><span>🏆</span>実績<span id="rewardBadge" class="reward-badge" hidden>0</span></button><button class="title-button" data-target="status" onclick="go('status')"><span>▥</span>能力</button><button class="title-button" data-target="equipment" onclick="go('equipment')"><span>◇</span>装備</button>`;
shortcuts.setAttribute('aria-label','ゲームメニュー');
const homeButton=document.createElement('button');homeButton.className='title-home';homeButton.textContent='⌂ ホーム';homeButton.onclick=()=>go('home');header.insertBefore(homeButton,shortcuts);
actions.hidden=true;document.querySelector('nav').remove();
const goWithMenu=go;go=function(page){goWithMenu(page);shortcuts.querySelectorAll('[data-target]').forEach(b=>{const active=b.dataset.target===page;b.classList.toggle('selected',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})};
renderAchievements();
