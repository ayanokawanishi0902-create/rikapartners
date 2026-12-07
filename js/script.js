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


// スクロール連動アニメーション（USP3つ：.badge-item）
window.addEventListener('load', () => {
  const badgeGrid = document.querySelector('.badge-grid');
  const badgeItems = document.querySelectorAll('.badge-grid .badge-item');

  if (!badgeGrid || badgeItems.length === 0) return;

  const checkBadges = () => {
    const rect = badgeGrid.getBoundingClientRect();
    // 画面の下端から少しでも（50px）入ったら発火
    if (rect.top < window.innerHeight - 50) {
      badgeItems.forEach((item) => item.classList.add('is-visible'));
      window.removeEventListener('scroll', checkBadges);
    }
  };

  window.addEventListener('scroll', checkBadges, { passive: true });
  checkBadges(); // 読み込み時点のチェック
});


// スクロール連動アニメーション（お悩みA・お悩みB：.problem-row）
window.addEventListener('load', () => {
  const problemRows = document.querySelectorAll('.problem-row');

  if (problemRows.length === 0) return;

  const checkProblemRows = () => {
    problemRows.forEach((row) => {
      if (row.classList.contains('is-visible')) return;

      const rect = row.getBoundingClientRect();
      // 画面の下から80pxほど入ったら発火
      if (rect.top < window.innerHeight - 80) {
        row.classList.add('is-visible');
      }
    });
  };

  window.addEventListener('scroll', checkProblemRows, { passive: true });
  checkProblemRows(); // 読み込み時点のチェック
});

// スクロール連動アニメーション（マーカー：「理科の学習効率化」）
window.addEventListener('load', () => {
  const markers = document.querySelectorAll('.js-marker');

  if (markers.length === 0) return;

  const checkMarkers = () => {
    markers.forEach((marker) => {
      if (marker.classList.contains('is-visible')) return;

      const rect = marker.getBoundingClientRect();
      // 画面の中央付近（上から55%の位置）に来たら発火
      if (rect.top < window.innerHeight * 0.55) {
        marker.classList.add('is-visible');
      }
    });
  };

  window.addEventListener('scroll', checkMarkers, { passive: true });
  checkMarkers(); // 読み込み時点のチェック
});


// スクロール連動アニメーション（選ばれる理由：.reason-card）
window.addEventListener('load', () => {
  const reasonCards = document.querySelectorAll('.reason-list .reason-card');

  if (reasonCards.length === 0) return;

  const checkReasonCards = () => {
    reasonCards.forEach((card) => {
      if (card.classList.contains('is-visible')) return;

      const rect = card.getBoundingClientRect();
      // 画面の下から80pxほど入ったら発火
      if (rect.top < window.innerHeight - 80) {
        card.classList.add('is-visible');
      }
    });
  };

  window.addEventListener('scroll', checkReasonCards, { passive: true });
  checkReasonCards(); // 読み込み時点のチェック
});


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


  // スクロール連動アニメーション（VOICE：.voice-item）
window.addEventListener('load', () => {
  const voiceItems = document.querySelectorAll('.voice-section .voice-item');

  if (voiceItems.length === 0) return;

  const checkVoiceItems = () => {
    voiceItems.forEach((item) => {
      if (item.classList.contains('is-visible')) return;

      const rect = item.getBoundingClientRect();
      // 画面の下から80pxほど入ったら発火
      if (rect.top < window.innerHeight - 80) {
        item.classList.add('is-visible');
      }
    });
  };

  window.addEventListener('scroll', checkVoiceItems, { passive: true });
  checkVoiceItems(); // 読み込み時点のチェック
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


// TOPに戻るボタンの出現＆スムーズスクロール（全ページ共通）
document.addEventListener('DOMContentLoaded', () => {
  const pageTopBtn = document.querySelector('.pagetop');

  if (!pageTopBtn) return;

  const togglePageTop = () => {
    if (window.scrollY >= 300) {
      pageTopBtn.classList.add('is-visible');
    } else {
      pageTopBtn.classList.remove('is-visible');
    }
  };

  // クリック時にスムーズに最上部へ戻る
  pageTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // スクロール時と初期読み込み時に判定
  window.addEventListener('scroll', togglePageTop, { passive: true });
  togglePageTop();
});


// ーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーコース・料金ページーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーーー //

// 「授業の流れ」アコーディオン開閉（コース・料金ページ）
document.addEventListener('DOMContentLoaded', () => {
  const accordionHeads = document.querySelectorAll('.flow-accordion-head');

  accordionHeads.forEach((head) => {
    head.addEventListener('click', () => {
      const parent = head.closest('.flow-accordion');
      const label = head.querySelector('.flow-accordion-label');
      const isOpen = parent.classList.toggle('is-open');

      head.setAttribute('aria-expanded', isOpen);
      if (label) {
        label.textContent = isOpen ? '「授業の流れ」' : '「授業の流れ」を見る';
      }
    });
  });
});