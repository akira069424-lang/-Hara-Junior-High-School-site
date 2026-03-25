const list = document.querySelectorAll('.list');
const pages = document.querySelectorAll('.page');

function activeLink() {
    // メニューのactiveクラスを切り替え
    list.forEach((item) => item.classList.remove('active'));
    this.classList.add('active');

    // 表示するページを切り替え (SPA風)
    const targetId = this.getAttribute('data-target');
    pages.forEach((page) => {
        page.classList.remove('active');
        // 少し遅延させてフェードインさせる（CSS transitionと連携）
        if (page.id === targetId) {
            setTimeout(() => {
                page.classList.add('active');
            }, 50); // わずかな遅延
        }
    });
}

list.forEach((item) => item.addEventListener('click', activeLink));

// GASのウェブアプリURL（デプロイ後に取得したものに差し替えてください）
const GAS_URL = 'https://script.google.com/macros/s/AKfycbzWbTJgnxqSadKEW5f-taQyk5K25kcAYLtKr_tZBXx36wpjV1oRKj15M_DV-cBWxFcH/exec';

async function fetchNews() {
    const container = document.querySelector('#news .card-container');
    
    try {
        const response = await fetch(GAS_URL);
        const data = await response.json();
        
        // HTMLを生成
        container.innerHTML = data.map(item => `
            <div class="feat-card" style="margin-bottom: 15px;">
                <small>${item.日付 || ''}</small>
                <h3>${item.タイトル}</h3>
                <p>${item.内容}</p>
            </div>
        `).join('');
    } catch (error) {
        container.innerHTML = '<p>お知らせの読み込みに失敗しました。</p>';
    }
}

// ページ読み込み時に実行
window.addEventListener('load', fetchNews);
