const {
    Provider,
    Method,
    Request,
    Response
} = require('./cloudstream-api');

class Anime3rb extends Provider {
    constructor() {
        super("Anime3rb", "https://anime3rb.com", "ar");
    }

    // دالة البحث عن الأنمي
    async search(query) {
        const url = `${this.baseUrl}/search?q=${encodeURIComponent(query)}`;
        const response = await this.client.get(url);
        
        // استخراج القائمة (هنا نستخدم Selectors لتحديد العناصر)
        const results = [];
        const items = response.document.select(".anime-card"); // الكلاس الافتراضي لبطاقة الأنمي
        
        items.forEach(item => {
            results.push({
                name: item.select(".title").text(),
                url: item.select("a").attr("href"),
                posterUrl: item.select("img").attr("src")
            });
        });
        return results;
    }

    // دالة جلب الحلقات وروابط المشاهدة
    async load(url) {
        const response = await this.client.get(url);
        const episodes = [];
        
        const epList = response.document.select(".episodes-list a");
        epList.forEach(ep => {
            episodes.push({
                name: ep.text(),
                url: ep.attr("href")
            });
        });

        return {
            name: response.document.select("h1").text(),
            episodes: episodes
        };
    }
}

module.exports = Anime3rb;
