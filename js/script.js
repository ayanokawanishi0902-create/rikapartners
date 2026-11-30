document.addEventListener('DOMContentLoaded', () => {
  // ハンバーガーメニュー開閉
  const hamburger = document.getElementById('js-hamburger');
  const drawer = document.getElementById('js-drawer');

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      drawer.classList.toggle('is-open');
    });

    // メニュー内リンククリックで閉じる
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
      });
    });
  }

  // コース・料金スライダー (初期表示を中央の「プランB ★一番人気」に設定)
  const planSwiper = new Swiper('.plan-swiper', {
    slidesPerView: 1.15,
    centeredSlides: true,
    spaceBetween: 16,
    initialSlide: 1, // 0:プランA, 1:プランB, 2:プランC
    pagination: {
      el: '.plan-pagination',
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2.2,
      }
    }
  });

  // YouTube動画スライダー
  const ytSwiper = new Swiper('.youtube-swiper', {
    slidesPerView: 1.4,
    spaceBetween: 16,
    pagination: {
      el: '.yt-pagination',
      clickable: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2.5,
      }
    }
  });
});


  // TOPに戻るボタンの出現
document.addEventListener('DOMContentLoaded', () => {
  const pageTopBtn = document.querySelector('.pagetop'); // TOPに戻るボタンのクラス名
  const triggerSection = document.querySelector('#reason'); // 「選ばれる理由」セクションのクラス名

  if (!pageTopBtn || !triggerSection) return;

  const togglePageTop = () => {
    // 「選ばれる理由」セクションの上端が、画面の上から80%の位置まで来たら表示
    const triggerPoint = triggerSection.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.8;

    if (window.scrollY >= triggerPoint) {
      pageTopBtn.classList.add('is-visible');
    } else {
      pageTopBtn.classList.remove('is-visible');
    }
  };

  // スクロール時と初期読み込み時に判定
  window.addEventListener('scroll', togglePageTop, { passive: true });
  togglePageTop();
});