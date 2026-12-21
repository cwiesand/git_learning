(function () {
    'use strict';

    // 找到页面上的第一个 h1
    var title = document.querySelector('h1');
    if (!title) {
        console.warn('未找到 h1 标题，下拉菜单未创建');
        return;
    }

    // ---------- 1. 让 h1 可点击 ----------
    title.style.cursor = 'pointer';
    title.style.userSelect = 'none';

    // ---------- 2. 动态创建下拉菜单 ----------
    var menu = document.createElement('ul');
    menu.id = 'custom-dropdown-menu';

    // 内联样式，不依赖外部 CSS
    menu.style.cssText = [
        'display: none',
        'position: absolute',
        'margin: 8px 0 0 0',
        'padding: 6px 0',
        'list-style: none',
        'background: #fff',
        'border-radius: 6px',
        'box-shadow: 0 4px 12px rgba(0,0,0,0.25)',
        'min-width: 160px',
        'z-index: 9999',
        'font-size: 15px'
    ].join(';');

    // 菜单项（随便改）
    var items = ['首页', '关于我们', '产品介绍', '帮助中心', '退出登录'];

    items.forEach(function (text) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.textContent = text;
        a.href = '#';
        a.style.cssText = [
            'display: block',
            'padding: 8px 16px',
            'color: #333',
            'text-decoration: none',
            'transition: background .15s'
        ].join(';');

        // hover 效果
        a.addEventListener('mouseenter', function () {
            a.style.background = '#f0f0f0';
            a.style.color = '#c00';
        });
        a.addEventListener('mouseleave', function () {
            a.style.background = 'transparent';
            a.style.color = '#333';
        });

        // 点击菜单项
        a.addEventListener('click', function (e) {
            e.preventDefault();
            console.log('你点击了：' + text);   // 换成你自己的逻辑
            hideMenu();
        });

        li.appendChild(a);
        menu.appendChild(li);
    });

    // ---------- 3. 定位：让菜单紧贴 h1 下方 ----------
    // 给 h1 包一层定位容器，避免影响你原有布局
    var wrapper = document.createElement('span');
    wrapper.style.cssText = 'position: relative; display: inline-block;';
    title.parentNode.insertBefore(wrapper, title);
    wrapper.appendChild(title);
    wrapper.appendChild(menu);

    // ---------- 4. 显示 / 隐藏逻辑 ----------
    function showMenu() {
        menu.style.display = 'block';
    }
    function hideMenu() {
        menu.style.display = 'none';
    }
    function toggleMenu() {
        menu.style.display === 'block' ? hideMenu() : showMenu();
    }

    // 点 h1 切换
    title.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMenu();
    });

    // 点页面其他地方关闭
    document.addEventListener('click', function (e) {
        if (!menu.contains(e.target) && e.target !== title) {
            hideMenu();
        }
    });

    // 按 Esc 关闭
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') hideMenu();
    });
})();