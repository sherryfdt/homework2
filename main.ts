// 定義 Beach 介面
interface Beach {
    id: number;
    name: string;
    location: string;
    description: string;
    imageUrl: string;
    link: string;
}

// 海景資料陣列
const beaches: Beach[] = [
    {
        id: 1,
        name: "蘭達吉拉瓦魯島",
        location: "馬爾地夫",
        description: "擁有世界上最清澈的海水和純白沙灘，是潛水和浮潛的天堂。",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/馬爾地夫+蘭達吉拉瓦魯島"
    },
    {
        id: 2,
        name: "聖托里尼沉船灣",
        location: "希臘",
        description: "著名的紅沙灘和藍頂教堂，是愛琴海上最浪漫的島嶼之一。",
        imageUrl: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/希臘+聖托里尼"
    },
    {
        id: 3,
        name: "Bora Bora",
        location: "法屬波里尼西亞",
        description: "被譽為太平洋上的珍珠，擁有令人驚嘆的潟湖和豪華水上屋。",
        imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/法屬波里尼西亞+Bora+Bora"
    },
    {
        id: 4,
        name: "白天堂沙灘",
        location: "澳洲聖靈群島",
        description: "擁有世界上最純淨的白色矽沙，海水呈現多層次的藍綠色。",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/澳洲+聖靈群島+白天堂沙灘"
    },
    {
        id: 5,
        name: "愛妮島",
        location: "菲律賓巴拉望",
        description: "由45個小島組成的群島，擁有石灰岩懸崖和隱藏的海灘。",
        imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/菲律賓+巴拉望+愛妮島"
    },
    {
        id: 6,
        name: "粉紅沙灘",
        location: "巴哈馬哈勃島",
        description: "擁有世界上最美麗的粉紅色沙灘，由珊瑚碎片和貝殼形成，在陽光下呈現夢幻的粉紅色調。",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/巴哈馬+哈勃島+粉紅沙灘"
    },
    {
        id: 7,
        name: "阿瑪菲海岸",
        location: "義大利",
        description: "被聯合國列為世界遺產，擁有壯麗的懸崖海岸線和色彩繽紛的村莊。",
        imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/義大利+阿瑪菲海岸"
    },
    {
        id: 8,
        name: "維克黑沙灘",
        location: "冰島",
        description: "獨特的黑色火山沙灘，與白色海浪形成強烈對比，充滿神秘感。",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/冰島+維克黑沙灘"
    },
    {
        id: 9,
        name: "水下瀑布",
        location: "模里西斯",
        description: "視覺上的水下瀑布奇觀，實際上是沙子和淤泥的流動造成的錯覺。",
        imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/模里西斯+水下瀑布"
    },
    {
        id: 10,
        name: "龍磐大草原",
        location: "台灣墾丁",
        description: "台灣最南端的海景草原，可以俯瞰太平洋的壯麗景色，是觀星和看日出的絕佳地點。",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&h=600&fit=crop",
        link: "https://www.google.com/maps/search/台灣+墾丁+龍磐大草原"
    }
];

// 渲染海景卡片
function renderBeachCards(): void {
    const container: HTMLElement | null = document.getElementById('beachContainer');
    
    if (!container) {
        console.error('找不到 beachContainer 元素');
        return;
    }

    container.innerHTML = '';

    beaches.forEach((beach: Beach) => {
        const card: HTMLDivElement = document.createElement('div');
        card.className = 'beach-card bg-white rounded-2xl overflow-hidden shadow-lg fade-in';
        
        card.innerHTML = `
            <div class="relative h-64 overflow-hidden">
                <img 
                    src="${beach.imageUrl}" 
                    alt="${beach.name}" 
                    class="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                >
                <div class="absolute top-4 right-4 bg-deep-ocean text-white px-3 py-1 rounded-full text-sm font-semibold">
                    #${beach.id}
                </div>
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-bold text-deep-ocean mb-2">${beach.name}</h3>
                <p class="text-mint-green font-semibold mb-3">
                    <i class="fas fa-map-marker-alt mr-2"></i>${beach.location}
                </p>
                <p class="text-gray-600 mb-4 leading-relaxed">${beach.description}</p>
                <a 
                    href="${beach.link}" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 bg-deep-ocean text-white px-6 py-3 rounded-full hover:bg-mint-green hover:text-deep-ocean transition-all duration-300"
                >
                    <i class="fas fa-map-marked-alt"></i>
                    <span>查看詳細地圖</span>
                </a>
            </div>
        `;

        container.appendChild(card);
    });
}

// 捲動觸發動畫
function initScrollAnimations(): void {
    const observerOptions: IntersectionObserverInit = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer: IntersectionObserver = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // 觀察所有需要動畫的元素
    const fadeElements: NodeListOf<Element> = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el: Element) => {
        observer.observe(el);
    });
}

// 平滑滾動到海景區塊
function initSmoothScroll(): void {
    const exploreBtn: HTMLElement | null = document.getElementById('exploreBtn');
    
    if (exploreBtn) {
        exploreBtn.addEventListener('click', (): void => {
            const oceanSection: HTMLElement | null = document.getElementById('ocean-top10');
            if (oceanSection) {
                oceanSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// 初始化所有功能
function init(): void {
    // 等待 DOM 載入完成
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', (): void => {
            renderBeachCards();
            initScrollAnimations();
            initSmoothScroll();
        });
    } else {
        renderBeachCards();
        initScrollAnimations();
        initSmoothScroll();
    }
}

// 執行初始化
init();
