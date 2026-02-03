import React, { forwardRef } from "react";
import "./PageNav.css";

const tabs = [
  { id: "obituary", label: "Биография", icon: "" },
  // для избранного показываем только иконку сердца из Flaticon UIcons
  { id: "favorites", label: "", icon: null },
  { id: "gallery", label: "Фотогалерея", icon: "" }
];

const PageNav = forwardRef(({ isCondensed }, ref) => {
  return (
    <nav
      ref={ref}
      className={`page-nav ${isCondensed ? "page-nav--fixed" : ""}`}
      aria-label="Profile sections"
    >
      <div className="page-nav__inner">
        <ul className="page-nav__list">
          {tabs.map((tab) => (
            <li key={tab.id} className="page-nav__item page-nav__item--active">
              <button className="page-nav__button" type="button">
                {tab.id === "favorites" ? (
                  <i className="fi fi-sr-heart page-nav__icon-heart" aria-hidden="true" />
                ) : (
                  <span className="page-nav__icon">{tab.icon}</span>
                )}
                {tab.label && <span>{tab.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
});

PageNav.displayName = "PageNav";

export default PageNav;