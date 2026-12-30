document.addEventListener('DOMContentLoaded', () => {
    // Fetch Prices
    async function fetchPrices() {
        try {
            const res = await fetch('proxy.php?action=prices');
            const data = await res.json();
            document.getElementById('prices-ticker').innerText = data.map(p => `${p.name}: ${p.value} (${p.change})`).join(' | ');
        } catch (err) {
            document.getElementById('prices-ticker').innerText = "خطا در دریافت قیمت‌ها. (حالت Mock فعال است)";
        }
    }
    fetchPrices();
    setInterval(fetchPrices, 60000);

    // Fetch News
    async function fetchNews() {
        try {
            const res = await fetch('proxy.php?action=news');
            const data = await res.json();
            const container = document.getElementById('news-container');
            container.innerHTML = data.map(item => `<div class="news-item"><h3>${item.title}</h3><p>${item.source}</p></div>`).join('');
        } catch (err) {
            console.error(err);
        }
    }
    fetchNews();

    // Notification logic
    const notifBtn = document.getElementById('notif-btn');
    if ('Notification' in window) {
        if (Notification.permission === 'granted') {
            notifBtn.style.display = 'none';
        }
        notifBtn.addEventListener('click', () => {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    notifBtn.style.display = 'none';
                    new Notification('اعلان‌ها فعال شد!', { body: 'اخبار مهم به شما اطلاع داده می‌شود.' });
                    if ('serviceWorker' in navigator) {
                        navigator.serviceWorker.register('sw.js');
                    }
                }
            });
        });
    } else {
        notifBtn.style.display = 'none';
    }
});
