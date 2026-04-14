import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "ru" | "kg";

type Translations = {
  [key in Language]: {
    "nav.features": string;
    "nav.map": string;
    "nav.chat": string;
    "nav.dashboard": string;
    "hero.title1": string;
    "hero.title2": string;
    "hero.title3": string;
    "hero.subtitle": string;
    "hero.exploreMap": string;
    "hero.startChat": string;
    "features.title": string;
    "common.bookNow": string;
    "common.planRoute": string;
    "common.hiddenGems": string;
    [key: string]: string;
  };
};

const translations: Translations = {
  en: {
    "nav.features": "Features",
    "nav.map": "Map",
    "nav.chat": "Chat",
    "nav.dashboard": "Dashboard",
    "hero.title1": "Travel",
    "hero.title2": "Kyrgyzstan",
    "hero.title3": "smarter",
    "hero.subtitle": "Avoid crowds. Discover hidden places. Support local.",
    "hero.exploreMap": "Explore Map",
    "hero.startChat": "Start Chat",
    "features.title": "Features",
    "common.bookNow": "Book Now",
    "common.planRoute": "Plan Route",
    "common.hiddenGems": "Hidden Gems",
    "feat.1.title": "Smart Routes",
    "feat.1.desc": "AI-optimized paths avoiding crowded zones",
    "feat.2.title": "Crowd Heatmap",
    "feat.2.desc": "Real-time crowd density across all regions",
    "feat.3.title": "AI Local Guide",
    "feat.3.desc": "Chat with Tengri for authentic recommendations",
    "feat.4.title": "Local Impact",
    "feat.4.desc": "See exactly where your money goes",
    "feat.5.title": "Hidden Gems",
    "feat.5.desc": "Discover off-the-beaten-path locations",
    "feat.6.title": "Easy Booking",
    "feat.6.desc": "Book local experiences in seconds",
  },
  ru: {
    "nav.features": "Функции",
    "nav.map": "Карта",
    "nav.chat": "Чат",
    "nav.dashboard": "Панель",
    "hero.title1": "Путешествуй",
    "hero.title2": "по Кыргызстану",
    "hero.title3": "умнее",
    "hero.subtitle": "Избегай толп. Открывай скрытые места. Поддерживай местных.",
    "hero.exploreMap": "Смотреть карту",
    "hero.startChat": "Начать чат",
    "features.title": "Функции",
    "common.bookNow": "Забронировать",
    "common.planRoute": "Маршрут",
    "common.hiddenGems": "Скрытые места",
    "feat.1.title": "Умные маршруты",
    "feat.1.desc": "Оптимизированные пути без толп",
    "feat.2.title": "Карта загруженности",
    "feat.2.desc": "Плотность людей в реальном времени",
    "feat.3.title": "Умный гид",
    "feat.3.desc": "Общайся с Тенгри для рекомендаций",
    "feat.4.title": "Местный вклад",
    "feat.4.desc": "Смотри, куда идут твои деньги",
    "feat.5.title": "Скрытые места",
    "feat.5.desc": "Уникальные локации вне маршрутов",
    "feat.6.title": "Легкое бронирование",
    "feat.6.desc": "Бронируй в считанные секунды",
  },
  kg: {
    "nav.features": "Функциялар",
    "nav.map": "Карта",
    "nav.chat": "Чат",
    "nav.dashboard": "Такта",
    "hero.title1": "Кыргызстанда",
    "hero.title2": "акылдуу",
    "hero.title3": "саякатта",
    "hero.subtitle": "Эл көп жерден кач. Жашыруун жерлерди тап. Жергиликтүүлөрдү колдо.",
    "hero.exploreMap": "Картаны көрүү",
    "hero.startChat": "Чатты баштоо",
    "features.title": "Функциялар",
    "common.bookNow": "Брондоо",
    "common.planRoute": "Маршрут",
    "common.hiddenGems": "Жашыруун жерлер",
    "feat.1.title": "Акылдуу жолдор",
    "feat.1.desc": "Эл көп эмес жолдор",
    "feat.2.title": "Элдин жыштыгы",
    "feat.2.desc": "Реалдуу убакытта маалымат",
    "feat.3.title": "Жергиликтүү гид",
    "feat.3.desc": "Тенгри менен баарлашуу",
    "feat.4.title": "Жергиликтүү таасир",
    "feat.4.desc": "Акчаңыз кайда кеткенин көрүңүз",
    "feat.5.title": "Жашыруун жерлер",
    "feat.5.desc": "Жаңы жерлерди ачыңыз",
    "feat.6.title": "Оңой брондоо",
    "feat.6.desc": "Брондоону тез жасаңыз",
  }
};

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
