// --- 占卜結果資料設定區 (方便集中修改) ---
const fortunesData = [
    {
        type: "大吉",
        desc: "星辰為你閃耀！今天是充滿奇蹟與順利的一天，所有的努力都將開花結果。",
        work: "長官看重你的才華，專案順利推進，正是展現實力的好時機。",
        study: "思緒無比清晰，難題迎刃而解，學習效率極高。",
        love: "桃花盛開，單身者有絕佳邂逅，有伴者感情大升溫。",
        money: "財星高照，可能會得到意想不到的驚喜收入或投資回報。",
        closing: "✨ 帶著自信大步向前，整個宇宙都在幫你！ ✨"
    },
    {
        type: "中吉",
        desc: "運勢穩健向上，保持愉快的心情，好事自然會來到身邊。",
        work: "循序漸進，與同事合作無間，能如期完成重要任務。",
        study: "穩紮穩打，溫故知新能帶給你對未來的全新啟發。",
        love: "溫馨平靜，一句簡單的關心與問候就能深深打動對方。",
        money: "收支平衡良好，非常適合開始規劃長期的理財目標。",
        closing: "🌟 保持微笑，幸運女神正溫柔地看著你呢！ 🌟"
    },
    {
        type: "小吉",
        desc: "有些微小的幸運藏在日常生活中，用心體會就能發現它。",
        work: "雖然有時忙碌，但都能平安順利度過，別忘了適當休息。",
        study: "稍微有些分心，換個環境讀書或者聽點輕音樂會有意想不到的效果。",
        love: "平淡就是福，默默的陪伴與傾聽勝過千言萬語。",
        money: "也許會在舊外套口袋找到零錢，小確幸就在你身邊。",
        closing: "🍀 珍惜微小的快樂，累積起來就是巨大的幸福。 🍀"
    },
    {
        type: "末吉",
        desc: "運勢看似平淡無奇，其實是蓄電池正在默默充電的時刻。",
        work: "可能會遇到一些繁瑣的小事，保持耐心一一處理即可。",
        study: "需要更多的專注力，別給自己太大壓力，按部就班慢慢來。",
        love: "別因為一點小誤會就生悶氣，坦誠溝通是解開結的關鍵。",
        money: "小心衝動購物，把錢花在刀口上，多比價準沒錯。",
        closing: "🌱 蹲得越低，是為了能跳得更高，繼續加油！ 🌱"
    },
    {
        type: "凶",
        desc: "今天可能會面臨一些突如其來的挑戰，但這正是考驗你智慧的時候。",
        work: "容易與人產生意見分歧，請保持冷靜與客觀，退一步海闊天空。",
        study: "進度有些落後，不要慌張，深呼吸重新擬定你的讀書計畫吧。",
        love: "容易因為情緒起伏較大而產生摩擦，請多多包容對方。",
        money: "有破財之危，出門在外請務必顧好隨身的貴重物品。",
        closing: "🌧️ 雨後總能看見彩虹，深呼吸，你有能力冷靜應對一切挑戰。 🌧️"
    },
    {
        type: "大凶",
        desc: "星星進入了暗源區，諸事多變，但請記得，否極就能泰來。",
        work: "計劃趕不上變化，建議低調行事，今天不宜強出頭。",
        study: "吸收力較弱，大腦需要休息，今天是適合早點就寢的日子。",
        love: "容易產生較大的爭執，給彼此一點個人空間沉澱一下情緒。",
        money: "切勿進行任何高風險投資或借貸，保守理財為上策。",
        closing: "🛡️ 每個低潮都是未來成長的養分，給自己一個溫暖的擁抱吧。 🛡️"
    },
    {
        type: "平",
        desc: "不好也不壞的平靜一天，學會享受這份沒有波瀾的安寧。",
        work: "按部就班，完成份內工作，沒有驚喜也沒有驚嚇的一天。",
        study: "依正常進度進行，是鞏固基礎知識的好時機。",
        love: "沒有特別的火花，但細水長流的感情其實也很美好。",
        money: "沒有意外開銷，當然也沒有意外收入，平平淡淡。",
        closing: "☕ 泡杯好茶，享受平凡日子裡難得的平靜與美好吧。 ☕"
    },
    {
        type: "桃花特強",
        desc: "愛之女神降臨！人際與戀愛關係將有突破性的美好進展！",
        work: "得益於你的好人緣，洽談業務或跨部門合作特別順利。",
        study: "會遇到熱心的同學或學長姐指點迷津，學習事半功倍。",
        love: "無論單身或有伴，今天你就是萬眾矚目的焦點，充滿魅力！",
        money: "可能會在交際應酬上有所花費，但是非常值得的投資。",
        closing: "💖 散發你的獨特光芒，勇敢大聲表達愛吧！ 💖"
    },
    {
        type: "財富滿盈",
        desc: "財神爺對你開懷大笑，今天是財源滾滾來的一天！",
        work: "辛勤工作終獲豐厚回報，有機會加薪或獲得額外獎金。",
        study: "投資在自己身上的學習，未來將為你帶來龐大的價值。",
        love: "可以請心愛的人吃頓好料，或是送個小驚喜禮物增進感情。",
        money: "正財偏財皆旺，甚至可以買張彩券試試今天的好手氣。",
        closing: "💎 財富是你實力的證明，好好享受你的甜美成果！ 💎"
    },
    {
        type: "靈感爆發",
        desc: "腦洞大開，創意源源不絕，今天是展現才華的最佳時機！",
        work: "大膽提出突破性的提案吧，絕對會讓眾人眼睛一亮。",
        study: "對於困難的學科能用全新的視角去理解，瞬間茅塞頓開。",
        love: "給伴侶一個充滿驚喜的約會點子吧，會讓感情急劇升溫！",
        money: "可能會因為一些獨特的想法或創作而獲得意想不到的斜槓收入。",
        closing: "🎨 盡情揮灑你的創意，整個世界都是你的畫布！ 🎨"
    }
];

// --- 繪製魔晶石粒子動畫 ---
const canvas = document.getElementById('crystal-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

// 建立粒子陣列
function initParticles() {
    particles = [];
    for (let i = 0; i < 40; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2.5 + 0.5,
            color: `rgba(${Math.random() * 100 + 155}, ${Math.random() * 50 + 50}, 255, ${Math.random() * 0.7 + 0.3})`,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5
        });
    }
}

// 繪製與更新粒子
function animateParticles() {
    // 繪製半透明黑色背景以產生拖尾效果
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 清除成透明方便配合 CSS background (如果想要拖尾可用 fillRect，這裡用 clearRect 保持背景純淨)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        // 增加發光效果
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        
        ctx.fill();
        
        // 重置 shadow 以免影響效能
        ctx.shadowBlur = 0;
        
        // 移動粒子
        p.x += p.vx;
        p.y += p.vy;
        
        // 撞到邊界時反彈
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    
    requestAnimationFrame(animateParticles);
}

// 啟動動畫
initParticles();
animateParticles();

// --- UI 互動邏輯 ---
const startScreen = document.getElementById('start-screen');
const resultScreen = document.getElementById('result-screen');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');
let isDrawing = false; // 防止重複點擊

// 點擊魔晶石占卜
drawBtn.addEventListener('click', () => {
    if (isDrawing) return;
    isDrawing = true;

    // 1. 加入震動 class
    drawBtn.classList.add('shaking');
    
    // 2. 模擬占卜運算時間 (1.5秒)
    setTimeout(() => {
        drawBtn.classList.remove('shaking');
        showResult();
        isDrawing = false;
    }, 1500); 
});

// 顯示抽卡結果
function showResult() {
    // 隨機抽取結果
    const randomIndex = Math.floor(Math.random() * fortunesData.length);
    const result = fortunesData[randomIndex];
    
    // 更新 DOM 內容
    document.getElementById('fortune-type').textContent = result.type;
    document.getElementById('fortune-desc').textContent = result.desc;
    document.getElementById('res-work').textContent = result.work;
    document.getElementById('res-study').textContent = result.study;
    document.getElementById('res-love').textContent = result.love;
    document.getElementById('res-money').textContent = result.money;
    document.getElementById('fortune-closing').textContent = result.closing;
    
    // 加入不同的文字顏色依據吉凶
    const titleElement = document.getElementById('fortune-type');
    if (result.type.includes("凶")) {
        titleElement.style.color = "#ff4d4d";
        titleElement.style.textShadow = "0 0 15px rgba(255, 77, 77, 0.6)";
    } else if (result.type === "平") {
        titleElement.style.color = "#aadeff";
        titleElement.style.textShadow = "0 0 15px rgba(170, 222, 255, 0.6)";
    } else {
        titleElement.style.color = "var(--accent-color)";
        titleElement.style.textShadow = "0 0 15px rgba(255, 157, 0, 0.6)";
    }

    // 將畫面從開始頁切換至結果頁
    startScreen.classList.remove('active');
    // 使用短暫的延遲讓 display 改變後再執行 animation
    setTimeout(() => {
        resultScreen.classList.add('active');
        // 讓畫面捲動到最上面
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
}

// 點擊重新占卜
retryBtn.addEventListener('click', () => {
    resultScreen.classList.remove('active');
    setTimeout(() => {
        startScreen.classList.add('active');
        // 讓畫面捲動到最上面
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
});
