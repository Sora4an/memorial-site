import React, { useEffect, useState, useRef } from "react";
import "./ProfilePage.css";
import HeroHeader from "../HeroHeader/HeroHeader";
import ProfileSummary from "../ProfileSummary/ProfileSummary";
import PageNav from "../PageNav/PageNav";

const HERO_HEADER_HEIGHT = 400; // высота фона с облаками
// Карточка схлопывается только после того, как фон облаков полностью скрылся
// Учитываем, что карточка находится ниже фона (margin-top: -50px)
// Поэтому добавляем запас, чтобы карточка точно оставалась расширенной пока фон виден
const CARD_SCROLL_THRESHOLD = HERO_HEADER_HEIGHT + 100; // порог для схлопывания карточки
// Высота компактной карточки (padding 6px*2 + фото 56px + gap + имя ≈ 60px)
const COMPACT_CARD_HEIGHT = 60;

const ProfilePage = () => {
  const [isCardCondensed, setIsCardCondensed] = useState(false);
  const [isNavFixed, setIsNavFixed] = useState(false);
  const navRef = useRef(null);
  const navInitialTopRef = useRef(null);
  const isNavFixedRef = useRef(false);

  useEffect(() => {
    // Сохраняем изначальную позицию навигации относительно верха документа
    const updateNavPosition = () => {
      if (navRef.current) {
        const rect = navRef.current.getBoundingClientRect();
        navInitialTopRef.current = rect.top + window.scrollY;
      }
    };
    
    // Ждем, пока DOM полностью отрендерится
    const timer = setTimeout(updateNavPosition, 0);
    updateNavPosition();
    
    window.addEventListener("resize", updateNavPosition);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateNavPosition);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      
      // Карточка схлопывается только после того, как фон облаков полностью скрылся
      // До этого момента карточка остается sticky и расширенной
      const cardCondensed = y >= CARD_SCROLL_THRESHOLD;
      setIsCardCondensed(cardCondensed);
      
      // Навигация прилипает только когда:
      // 1. Карточка уже схлопнулась (фон облаков скрылся)
      // 2. И scrollY достиг позиции навигации минус высота компактной карточки
      // Это означает, что схлопнувшаяся карточка (fixed top: 0) достигла позиции навигации
      if (cardCondensed && navInitialTopRef.current !== null) {
        // Навигация прилипает когда scrollY достигает её изначальной позиции минус высота компактной карточки
        // В этот момент нижняя граница компактной карточки (на top: 0, высота ~90px) 
        // встречается с верхней границей навигации
        const navThreshold = navInitialTopRef.current - COMPACT_CARD_HEIGHT;
        const shouldFix = y >= navThreshold;
        
        isNavFixedRef.current = shouldFix;
        setIsNavFixed(shouldFix);
      } else {
        // Если карточка еще не схлопнулась, навигация остается на месте
        isNavFixedRef.current = false;
        setIsNavFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Вызываем сразу для начального состояния
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`profile-page ${isNavFixed ? "profile-page--condensed" : ""}`}>
      {/* Фон с облаками - статичный, фиксированной высоты */}
      <HeroHeader />
      
      {/* Карточка профиля - ниже фона, часть страницы */}
      <ProfileSummary isCondensed={isCardCondensed} />
      
      {/* Навигация - ниже карточки, прилипает только когда карточка схлопнулась и достигла её */}
      <PageNav ref={navRef} isCondensed={isNavFixed} />

      {/* заглушка основного контента, чтобы было что прокручивать */}
      <main className="profile-page__content">
        <section className="profile-page__quote">
          <p>
            "Лучиком солнца навсегда ты будешь в наших сердцах…."
          </p>
        </section>
        <div style={{ height: "1500px" }} />
      </main>
    </div>
  );
};

export default ProfilePage;