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
