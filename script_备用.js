// ==========================================
// 1. 数据驱动：海报模板配置库
// ==========================================
const posterTemplates = [
    {
        id: 'poster_1',
        title: '海报1',
        width: 3508,
        height: 3800,
        colors: { bg: '#D3010D', red: '#E20014', yellow: '#FBF2A5' },
        html: `
            <div contenteditable="true" style="width: 3508px; left: 0px; top: 98px; position: absolute; text-align: center; color: white; font-size: 220px; font-family: 'MiSans'; font-weight: 700; line-height: 192px; word-wrap: break-word">火花思维</div>
            <div style="width: 3508px; left: 0px; top: 390px; position: absolute; text-align: center">
                <span contenteditable="true" style="color: white; font-size: 190px; font-family: 'MiSans'; font-weight: 700; line-height: 156px; word-wrap: break-word">火花新思维*达人</span>
                <span contenteditable="true" style="color: var(--accent-yellow-text); font-size: 190px; font-family: 'MiSans'; font-weight: 700; line-height: 156px; word-wrap: break-word">6月重磅福利活动</span>
            </div>
            
            <div style="width: 3188px; height: 1072px; left: 160px; top: 629px; position: absolute; background: white; box-shadow: 0px 12px 24px rgba(0, 0, 0, 0.18); overflow: hidden; border-radius: 128px">
                <div style="width: 2970px; height: 760px; left: 108px; top: 122px; position: absolute; background: #FFF6E1; overflow: hidden; border-radius: 34px">
                    <div contenteditable="true" style="width: 330px; left: 122px; top: 171px; position: absolute; color: #3C1416; font-size: 76px; font-family: 'MiSans'; font-weight: 600; line-height: 92px; word-wrap: break-word">首发立减</div>
                    <div contenteditable="true" style="width: 390px; left: 441px; top: 153px; position: absolute; color: var(--accent-red-color); font-size: 110px; font-family: 'MiSans'; font-weight: 700; line-height: 116px; word-wrap: break-word">300元</div>
                    <div contenteditable="true" style="width: 420px; left: 122px; top: 294px; position: absolute; color: #3C1416; font-size: 58px; font-family: 'MiSans'; font-weight: 600; line-height: 72px; word-wrap: break-word">实际到手价</div>
                    <div style="width: 1076px; left: 86px; top: 404px; position: absolute">
                        <span contenteditable="true" style="color: var(--accent-red-color); font-size: 300px; font-family: 'MiSans'; font-weight: 700; line-height: 236px; word-wrap: break-word">5830</span>
                        <span contenteditable="true" style="color: var(--accent-red-color); font-size: 140px; font-family: 'MiSans'; font-weight: 700; line-height: 236px; word-wrap: break-word">元</span>
                    </div>
                    <div style="width: 0px; height: 566px; left: 1048px; top: 75px; position: absolute; outline: 4px #F1CC91 solid; outline-offset: -2px"></div>
                    <div contenteditable="true" style="width: 280px; left: 1230px; top: 100px; position: absolute; color: var(--accent-red-color); font-size: 200px; font-family: 'MiSans'; font-weight: 700; line-height: 218px; word-wrap: break-word">64</div>
                    <div contenteditable="true" style="width: 474px; left: 1510px; top: 153px; position: absolute; color: #3C1416; font-size: 188px; font-family: 'MiSans'; font-weight: 700; line-height: 116px; word-wrap: break-word">节课</div>
                    
                    <div style="width: 338px; height: 116px; padding: 10px; left: 1940px; top: 153px; position: absolute; background: var(--accent-red-color); border-radius: 20px; justify-content: center; align-items: center; gap: 10px; display: inline-flex">
                        <div contenteditable="true" style="text-align: center; color: white; font-size: 70px; font-family: 'MiSans'; font-weight: 600; line-height: 56px; word-wrap: break-word">最高到手</div>
                    </div>
                    <div contenteditable="true" style="width: 1650px; left: 1230px; top: 348px; position: absolute; color: #3C1416; font-size: 72px; font-family: 'MiSans'; font-weight: 500; line-height: 116px; word-wrap: break-word">52节正价课+1节新手任务+4节伴读奖任+<br/>周分享任务做完最高可获得3节(6月加码活动)+<br/>达人专属2W火花币（可手动兑换4节）</div>
                </div>
                
                <div style="width: 585px; height: 132px; left: 213px; top: 121.74px; position: absolute; transform: rotate(-7deg); transform-origin: top left; background: #FFF9EE; overflow: hidden; border-radius: 34px; outline: 2px #ECB56F solid; outline-offset: -2px">
                    <div contenteditable="true" style="width: 514.77px; left: 41.20px; top: 35.30px; position: absolute; text-align: center; color: #3C1416; font-size: 68px; font-family: 'MiSans'; font-weight: 700; line-height: 70px; word-wrap: break-word">日常价 6130元</div>
                </div>
                
                <div style="width: 80px; left: 360px; top: 918px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 62px; font-family: 'MiSans'; font-weight: 700; line-height: 72px; word-wrap: break-word">▶</div>
                <div contenteditable="true" style="width: 2364px; left: 471px; top: 918px; position: absolute; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 400; line-height: 76px; word-wrap: break-word">温馨提示:8节任务赠课需完成对应任务方可领取，未完成任务无法获取课时。</div>
            </div>
            
            <div style="width: 3188px; height: 1900px; left: 160px; top: 1760px; position: absolute; background: white; box-shadow: 0px 12px 24px rgba(0, 0, 0, 0.16); overflow: hidden; border-radius: 94px">
                
                <div style="width: 100%; top: 60px; position: absolute; text-align: center; justify-content: center; display: flex;">
                    <div style="color: var(--accent-red-color); font-size: 110px; font-family: 'MiSans'; font-weight: 600; line-height: 120px; letter-spacing: 4px; text-align: center; background: #FFE897; padding: 20px 80px; border-radius: 80px;">
                        <span contenteditable="true">达人6月专属活动额外赠送(价值</span>
                        <span contenteditable="true" style="font-size: 130px; font-weight: 700; letter-spacing: 6px;">2327</span>
                        <span contenteditable="true">元)</span>
                    </div>
                </div>
                
                <div class="gift-card" style="left: 127px; top: 280px;">
                    <div class="upload-zone" data-id="gift1"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 60px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">小灶课</div>
                    <div contenteditable="true" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值1600元</div>
                </div>
                
                <div class="gift-card" style="left: 872px; top: 280px;">
                    <div class="upload-zone" data-id="gift2"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 60px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">美菱立式落地塔扇</div>
                    <div contenteditable="true" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值499元</div>
                </div>
                
                <div class="gift-card" style="left: 1617px; top: 280px;">
                    <div class="upload-zone" data-id="gift3"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 56px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">迪士尼疯狂动物城水杯</div>
                    <div contenteditable="true" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值129元</div>
                </div>
                
                <div class="gift-card" style="left: 2362px; top: 280px;">
                    <div class="upload-zone" data-id="gift4"><div class="upload-placeholder">上传图片</div></div>
                    <div contenteditable="true" style="width: 100%; top: 620px; position: absolute; text-align: center; color: #7F3335; font-size: 60px; font-family: 'MiSans'; font-weight: 500; line-height: 70px;">火花定制96策略挂图</div>
                    <div contenteditable="true" style="width: 100%; top: 720px; position: absolute; text-align: center; color: var(--accent-red-color); font-size: 80px; font-family: 'MiSans'; font-weight: 700; line-height: 88px;">价值99元</div>
                </div>
                
                <div id="rules-container" style="width: 2935px; height: 580px; left: 127px; top: 1250px; position: absolute; background: #FFF9EE; overflow: hidden; border-radius: 30px; outline: 4px #F5D7AC solid; outline-offset: -4px; padding: 45px 70px; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;">
                                <div style="display: flex; align-items: center; gap: 45px; width: 100%;">
                                    <img src="./liwu.svg" style="width: 100px; height: 100px; flex-shrink: 0; object-fit: contain;" alt="icon">
                                    <div contenteditable="true" style="flex: 1; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 300; line-height: 80px; word-wrap: break-word;">实物礼品&拓展课&火花币领取规则: 以上赠品仅限未注册过火花产品的新用户享受，老生/在读用户/换号下单均不享受</div>
                                </div>
                                <div style="display: flex; align-items: center; gap: 45px; width: 100%;">
                                    <img src="./liwu.svg" style="width: 100px; height: 100px; flex-shrink: 0; object-fit: contain;" alt="icon">
                                    <div contenteditable="true" style="flex: 1; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 300; line-height: 80px; word-wrap: break-word;">发货时间：6月1日-6月30日下单的用户, 实物礼品将于8月5日发出; 拓展课&火花币：将于8月5日充值完成;</div>
                                </div>
                                <div style="display: flex; align-items: center; gap: 45px; width: 100%;">
                                    <img src="./liwu.svg" style="width: 100px; height: 100px; flex-shrink: 0; object-fit: contain;" alt="icon">
                                    <div contenteditable="true" style="flex: 1; color: #3C1416; font-size: 66px; font-family: 'MiSans'; font-weight: 300; line-height: 80px; word-wrap: break-word;">拓展课查看方式：家长端APP-我的-点击拓展课, 有效期3年</div>
                                </div>
                            </div>
            </div>
        `
    },
    // 为你预留海报 2-7，结构留空，可随时填充 HTML
    { id: 'poster_2', title: '海报2', width: 2000, height: 3000, colors: { bg: '#1A56D9', red: '#FF5722', yellow: '#FFC107' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报2</div>` },
    { id: 'poster_3', title: '海报3', width: 2500, height: 3500, colors: { bg: '#28A745', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报3</div>` },
    { id: 'poster_4', title: '海报4', width: 3508, height: 3800, colors: { bg: '#6F42C1', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报4</div>` },
    { id: 'poster_5', title: '海报5', width: 3508, height: 3800, colors: { bg: '#FD7E14', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报5</div>` },
    { id: 'poster_6', title: '海报6', width: 3508, height: 3800, colors: { bg: '#20C997', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报6</div>` },
    { id: 'poster_7', title: '海报7', width: 3508, height: 3800, colors: { bg: '#000000', red: '#E20014', yellow: '#FBF2A5' }, html: `<div style="font-size:150px; color:#fff; text-align:center; padding-top:400px;">预留海报7</div>` }
];


// ==========================================
// 2. 核心状态与初始化引擎
// ==========================================
let currentTemplateId = posterTemplates[0].id;
let currentTemplateConfig = posterTemplates[0];

const navContainer = document.getElementById('poster-nav');
const transformLayer = document.getElementById('poster-transform-layer');
const posterContent = document.getElementById('poster-content');
const posterContentWrapper = document.getElementById('poster-content-wrapper');
const previewContainer = document.getElementById('preview-container');
const zoomDisplay = document.getElementById('zoom-display');

// 初始化渲染左侧导航按钮
function initNav() {
    navContainer.innerHTML = '';
    posterTemplates.forEach((tpl, index) => {
        const btn = document.createElement('button');
        btn.className = `nav-btn ${tpl.id === currentTemplateId ? 'active' : ''}`;
        btn.innerText = tpl.title;
        btn.onclick = () => {
            if(confirm('切换海报将重置当前未保存的操作历史，是否继续？')) {
                loadTemplate(tpl.id);
            }
        };
        navContainer.appendChild(btn);
    });
}

// 核心渲染逻辑
function loadTemplate(templateId) {
    currentTemplateId = templateId;
    currentTemplateConfig = posterTemplates.find(t => t.id === templateId);

    // 1. 更新 UI 标题
    document.getElementById('current-poster-title').innerText = currentTemplateConfig.title;
    initNav(); // 刷新高亮状态

    // 2. 动态注入容器尺寸和HTML内容
    transformLayer.style.width = currentTemplateConfig.width + 'px';
    transformLayer.style.height = currentTemplateConfig.height + 'px';
    posterContent.style.width = currentTemplateConfig.width + 'px';
    posterContent.style.height = currentTemplateConfig.height + 'px';
    posterContent.innerHTML = currentTemplateConfig.html;

    // 3. 注入色彩变量
    const colors = currentTemplateConfig.colors;
    document.getElementById('color-bg').value = colors.bg;
    document.getElementById('color-accent-red').value = colors.red;
    document.getElementById('color-accent-yellow').value = colors.yellow;
    
    document.getElementById('hex-bg').innerText = colors.bg.toUpperCase();
    document.getElementById('hex-accent-red').innerText = colors.red.toUpperCase();
    document.getElementById('hex-accent-yellow').innerText = colors.yellow.toUpperCase();
    
    posterContentWrapper.style.setProperty('--main-bg-color', colors.bg);
    posterContentWrapper.style.setProperty('--accent-red-color', colors.red);
    posterContentWrapper.style.setProperty('--accent-yellow-text', colors.yellow);

    // 4. 重置状态 & 居中校准
    if(activeTextElement) activeTextElement.classList.remove('is-active');
    activeTextElement = null;
    document.getElementById('text-empty-state').style.display = 'block';
    document.getElementById('text-active-state').style.display = 'none';

    historyStack.length = 0;
    historyIndex = -1;

    setTimeout(() => { 
        autoFitPoster(); 
        pushHistory(); 
    }, 50);
}


// ==========================================
// 3. 完美居中与缩放平移引擎
// ==========================================
let transformState = { scale: 0.16, x: 0, y: 0 };
let isPanning = false, startPanMouse = { x: 0, y: 0 }, startPanOffset = { x: 0, y: 0 };

function rgbToHex(rgb) {
    const match = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return rgb;
    function hex(x) { return ("0" + parseInt(x).toString(16)).slice(-2); }
    return "#" + hex(match[1]) + hex(match[2]) + hex(match[3]);
}

function autoFitPoster() {
    const rect = previewContainer.getBoundingClientRect();
    const vw = rect.width;
    const vh = rect.height;
    
    if (vw === 0 || vh === 0) { setTimeout(autoFitPoster, 50); return; }

    const posterW = currentTemplateConfig.width;
    const posterH = currentTemplateConfig.height;
    
    const targetHeight = vh * 0.80; 
    const targetWidth = vw * 0.90;  
    
    transformState.scale = Math.min(targetWidth / posterW, targetHeight / posterH);
    if (isNaN(transformState.scale)) transformState.scale = 0.15;
    
    // 纯数学计算居中，弃用 CSS 锚点负边距
    transformState.x = (vw - posterW * transformState.scale) / 2;
    transformState.y = (vh - posterH * transformState.scale) / 2;
    applyTransform();
}

function applyTransform() {
    transformLayer.style.transform = `translate(${transformState.x}px, ${transformState.y}px) scale(${transformState.scale})`;
    zoomDisplay.innerText = `${Math.round(transformState.scale * 100)}%`;
}

// 事件监听 - 平移与滚轮缩放
previewContainer.addEventListener('mousedown', (e) => {
    if (e.target.hasAttribute('contenteditable') || e.target.classList.contains('uploaded-img') || e.target.closest('.upload-zone') || e.target.closest('.floating-toolbar')) return;
    isPanning = true;
    previewContainer.style.cursor = 'grabbing';
    startPanMouse = { x: e.clientX, y: e.clientY };
    startPanOffset = { x: transformState.x, y: transformState.y };
});
window.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    transformState.x = startPanOffset.x + (e.clientX - startPanMouse.x);
    transformState.y = startPanOffset.y + (e.clientY - startPanMouse.y);
    applyTransform();
});
window.addEventListener('mouseup', () => { if (isPanning) { isPanning = false; previewContainer.style.cursor = 'grab'; } });

window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey) {
        if (e.key === '=' || e.key === '+') { e.preventDefault(); zoomCanvas(1.1); } 
        else if (e.key === '-') { e.preventDefault(); zoomCanvas(0.9); }
    }
});

function zoomCanvas(factor) {
    const oldScale = transformState.scale;
    const newScale = Math.max(0.02, Math.min(5, oldScale * factor));
    const rect = previewContainer.getBoundingClientRect();
    const centerX = rect.width / 2; const centerY = rect.height / 2;
    
    transformState.x = centerX - (centerX - transformState.x) * (newScale / oldScale);
    transformState.y = centerY - (centerY - transformState.y) * (newScale / oldScale);
    transformState.scale = newScale;
    applyTransform();
}


// ==========================================
// 4. 文字编辑与样式绑定
// ==========================================
let activeTextElement = null;
const inputContent = document.getElementById('edit-content'), inputSize = document.getElementById('edit-size');
const inputWeight = document.getElementById('edit-weight'), inputColor = document.getElementById('edit-color'), inputColorHex = document.getElementById('edit-color-hex');

document.addEventListener('mousedown', (e) => {
    if (e.target.hasAttribute('contenteditable')) {
        if(activeTextElement) activeTextElement.classList.remove('is-active');
        activeTextElement = e.target;
        activeTextElement.classList.add('is-active');
        
        const computed = window.getComputedStyle(activeTextElement);
        inputContent.value = activeTextElement.innerHTML.replace(/<br\s*[\/]?>/gi, '\n');
        inputSize.value = parseFloat(computed.fontSize);
        
        const weight = computed.fontWeight;
        inputWeight.value = { 'normal': '400', 'bold': '700' }[weight] || weight;
        
        let hexColor = rgbToHex(computed.color);
        if (activeTextElement.style.color && activeTextElement.style.color.includes('var(')) {
            const varName = activeTextElement.style.color.match(/var\((--[\w-]+)\)/)[1];
            hexColor = rgbToHex(window.getComputedStyle(posterContentWrapper).getPropertyValue(varName).trim());
        }
        if(hexColor.length > 7 || hexColor.startsWith('rgba')) hexColor = '#000000';
        
        inputColor.value = hexColor; inputColorHex.innerText = hexColor.toUpperCase();
        document.getElementById('text-empty-state').style.display = 'none'; document.getElementById('text-active-state').style.display = 'block';
    } else if (!e.target.closest('.sidebar') && !e.target.closest('.floating-toolbar')) {
        if(activeTextElement) activeTextElement.classList.remove('is-active');
        activeTextElement = null;
        document.getElementById('text-empty-state').style.display = 'block'; document.getElementById('text-active-state').style.display = 'none';
    }
});

function syncTextStyles() {
    if (!activeTextElement) return;
    activeTextElement.style.fontSize = inputSize.value + 'px';
    activeTextElement.style.fontWeight = inputWeight.value;
    activeTextElement.style.color = inputColor.value;
    activeTextElement.innerHTML = inputContent.value.replace(/\n/g, '<br>');
    inputColorHex.innerText = inputColor.value.toUpperCase();
}

inputContent.addEventListener('input', syncTextStyles);
inputSize.addEventListener('input', syncTextStyles);
inputWeight.addEventListener('change', syncTextStyles);
inputColor.addEventListener('input', syncTextStyles);
[inputContent, inputSize, inputWeight, inputColor].forEach(el => { el.addEventListener('change', pushHistory); });

let textInputTimer = null;
document.addEventListener('input', (e) => {
    if (e.target.hasAttribute('contenteditable')) {
        if(activeTextElement === e.target) inputContent.value = e.target.innerHTML.replace(/<br\s*[\/]?>/gi, '\n');
        clearTimeout(textInputTimer); textInputTimer = setTimeout(pushHistory, 800);
    }
});


// ==========================================
// 5. 图片上传与不裁剪渲染 (Masking)
// ==========================================
let activeUploadZone = null, activeImage = null;
let isMovingImage = false, startImgMouse = { x: 0, y: 0 }, startImgOffset = { x: 0, y: 0 };

document.addEventListener('click', (e) => {
    const zone = e.target.closest('.upload-zone');
    if (zone && !e.target.classList.contains('uploaded-img')) {
        activeUploadZone = zone; document.getElementById('hidden-file-input').click();
    }
});

document.getElementById('hidden-file-input').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0] && activeUploadZone) {
        handleImageFile(e.target.files[0], activeUploadZone); e.target.value = '';
    }
});
document.addEventListener('dragover', (e) => { if(e.target.closest('.upload-zone')) e.preventDefault(); });
document.addEventListener('drop', (e) => {
    const zone = e.target.closest('.upload-zone');
    if (zone) { e.preventDefault(); if (e.dataTransfer.files[0]) handleImageFile(e.dataTransfer.files[0], zone); }
});
document.addEventListener('paste', (e) => {
    const focusedZone = document.querySelector('.upload-zone:hover');
    if (focusedZone && e.clipboardData.files[0]) handleImageFile(e.clipboardData.files[0], focusedZone);
});

function handleImageFile(file, zone) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        const oldImg = zone.querySelector('.uploaded-img'); if (oldImg) oldImg.remove();
        const img = document.createElement('img'); img.src = event.target.result;
        img.className = 'uploaded-img'; img.dataset.x = '0'; img.dataset.y = '0'; img.dataset.scale = '1';
        zone.appendChild(img); zone.classList.add('has-image');
        
        img.onload = () => {
            // 利用 Math.max 实现覆盖并采用 Masking 防裁剪效果
            const initialScale = Math.max(zone.clientWidth / img.naturalWidth, zone.clientHeight / img.naturalHeight);
            img.dataset.scale = initialScale;
            img.dataset.x = (zone.clientWidth - img.naturalWidth * initialScale) / 2;
            img.dataset.y = (zone.clientHeight - img.naturalHeight * initialScale) / 2;
            renderImgTransform(img); pushHistory();
        };
    };
    reader.readAsDataURL(file);
}

function renderImgTransform(img) { img.style.transform = `translate(${img.dataset.x}px, ${img.dataset.y}px) scale(${img.dataset.scale})`; }

document.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('uploaded-img')) {
        isMovingImage = true; activeImage = e.target;
        startImgMouse = { x: e.clientX, y: e.clientY };
        startImgOffset = { x: parseFloat(activeImage.dataset.x), y: parseFloat(activeImage.dataset.y) };
        e.stopPropagation(); e.preventDefault();
    }
});
document.addEventListener('mousemove', (e) => {
    if (!isMovingImage || !activeImage) return;
    activeImage.dataset.x = startImgOffset.x + (e.clientX - startImgMouse.x) / transformState.scale;
    activeImage.dataset.y = startImgOffset.y + (e.clientY - startImgMouse.y) / transformState.scale;
    renderImgTransform(activeImage);
});
document.addEventListener('mouseup', () => { if (isMovingImage) { isMovingImage = false; activeImage = null; pushHistory(); } });

document.addEventListener('wheel', (e) => {
    const zone = e.target.closest('.upload-zone');
    if (zone) {
        const img = zone.querySelector('.uploaded-img');
        if (img) {
            e.preventDefault();
            let s = parseFloat(img.dataset.scale); const oldS = s;
            s = Math.max(0.05, Math.min(10, s * (e.deltaY < 0 ? 1.05 : 0.95)));
            
            const rect = zone.getBoundingClientRect();
            const mx = (e.clientX - rect.left) / transformState.scale;
            const my = (e.clientY - rect.top) / transformState.scale;
            
            img.dataset.x = mx - (mx - parseFloat(img.dataset.x)) * (s / oldS);
            img.dataset.y = my - (my - parseFloat(img.dataset.y)) * (s / oldS);
            img.dataset.scale = s; renderImgTransform(img);
            
            clearTimeout(window.wheelHistoryTimer); window.wheelHistoryTimer = setTimeout(pushHistory, 300);
        }
    }
}, { passive: false });


// 色彩绑定
const colorBindings = [
    { id: 'color-bg', hexId: 'hex-bg', cssVar: '--main-bg-color' },
    { id: 'color-accent-red', hexId: 'hex-accent-red', cssVar: '--accent-red-color' },
    { id: 'color-accent-yellow', hexId: 'hex-accent-yellow', cssVar: '--accent-yellow-text' }
];
colorBindings.forEach(b => {
    const el = document.getElementById(b.id), hexEl = document.getElementById(b.hexId);
    el.addEventListener('input', (e) => {
        posterContentWrapper.style.setProperty(b.cssVar, e.target.value);
        hexEl.innerText = e.target.value.toUpperCase();
    });
    el.addEventListener('change', pushHistory);
});


// ==========================================
// 6. 历史档案管理
// ==========================================
const historyStack = []; let historyIndex = -1;

function captureState() {
    if(activeTextElement) activeTextElement.classList.remove('is-active');
    const state = {
        templateId: currentTemplateId,
        html: document.getElementById('poster-content').innerHTML,
        colors: { bg: document.getElementById('color-bg').value, red: document.getElementById('color-accent-red').value, yellow: document.getElementById('color-accent-yellow').value }
    };
    if(activeTextElement) activeTextElement.classList.add('is-active');
    return state;
}

function applyState(state) {
    if (!state) return;
    activeTextElement = null;
    document.getElementById('text-empty-state').style.display = 'block';
    document.getElementById('text-active-state').style.display = 'none';

    document.getElementById('poster-content').innerHTML = state.html;
    
    document.getElementById('color-bg').value = state.colors.bg;
    document.getElementById('color-accent-red').value = state.colors.red;
    document.getElementById('color-accent-yellow').value = state.colors.yellow;
    
    document.getElementById('hex-bg').innerText = state.colors.bg.toUpperCase();
    document.getElementById('hex-accent-red').innerText = state.colors.red.toUpperCase();
    document.getElementById('hex-accent-yellow').innerText = state.colors.yellow.toUpperCase();
    
    posterContentWrapper.style.setProperty('--main-bg-color', state.colors.bg);
    posterContentWrapper.style.setProperty('--accent-red-color', state.colors.red);
    posterContentWrapper.style.setProperty('--accent-yellow-text', state.colors.yellow);
    
    document.getElementById('btn-undo').disabled = (historyIndex <= 0);
    document.getElementById('btn-redo').disabled = (historyIndex >= historyStack.length - 1);
}

function pushHistory() {
    const s = captureState();
    if (historyIndex >= 0 && historyStack[historyIndex].html === s.html) return;
    if (historyIndex < historyStack.length - 1) historyStack.splice(historyIndex + 1);
    historyStack.push(s);
    if (historyStack.length > 40) historyStack.shift();
    historyIndex = historyStack.length - 1;
    document.getElementById('btn-undo').disabled = (historyIndex <= 0);
    document.getElementById('btn-redo').disabled = true;
}

document.getElementById('btn-undo').addEventListener('click', () => { if (historyIndex > 0) applyState(historyStack[--historyIndex]); });
document.getElementById('btn-redo').addEventListener('click', () => { if (historyIndex < historyStack.length - 1) applyState(historyStack[++historyIndex]); });

function saveToLocal() {
    localStorage.setItem('poster_save_pro_max', JSON.stringify(captureState()));
    alert('✅ 当前海报进度已保存。');
}

function loadFromLocal() {
    const savedData = localStorage.getItem('poster_save_pro_max');
    if (savedData) {
        try {
            const state = JSON.parse(savedData);
            if(state.templateId !== currentTemplateId) {
                if(confirm('存档属于不同海报，是否跳转加载？')) loadTemplate(state.templateId);
                else return;
            }
            applyState(state); pushHistory(); 
        } catch(e) { alert('读取存档失败。'); }
    } else { alert('没有找到本地存档。'); }
}


// ==========================================
// 7. 渲染导出
// ==========================================
function downloadPoster() {
    if(activeTextElement) activeTextElement.classList.remove('is-active');
    if (document.activeElement) document.activeElement.blur();
    
    html2canvas(posterContentWrapper, { scale: 1, useCORS: true, backgroundColor: null }).then(canvas => {
        const link = document.createElement('a');
        link.download = `${currentTemplateConfig.title}_${new Date().getTime()}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.95);
        link.click();
    }).catch(err => alert('渲染出错'));
}


// ==========================================
// 8. 窗口启动
// ==========================================
window.addEventListener('resize', autoFitPoster);
window.addEventListener('load', () => {
    initNav();
    loadTemplate(posterTemplates[0].id);
});