'use client';

import React, { useEffect, useState } from 'react';
import usaIcon from '../../../public/Icons/Reilverse_Assets/usaFlag.svg';
import chinaIcon from '../../../public/Icons/Reilverse_Assets/chinaFlag.svg';
import combodiaIcon from '../../../public/Icons/Reilverse_Assets/combodiaFlag.svg';
import dropdown from '../../../public/Icons/Reilverse_Assets/dropdown.svg';
import Image from 'next/image';

const GoogleTranslate = () => {
  const getInitialLanguage = () => {
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('selectedLanguage');
      return savedLanguage ? (savedLanguage as keyof typeof langMap) : 'ENGLISH';
    }
    return 'ENGLISH'; // Default fallback if `window` is undefined (during SSR)
  };

  const [selectedLanguage, setSelectedLanguage] = useState<keyof typeof langMap>(getInitialLanguage);


  const langMap = {
    ENGLISH: 'en',
    CHINESE: 'zh-CN',
    KHMER: 'km',
  } as const;

  useEffect(() => {
    // inject script once
    if (!window.google) {
      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }

    // callback
    // window.googleTranslateElementInit = () => {
    //   new window.google.translate.TranslateElement(
    //     {
    //       pageLanguage: 'en',
    //       includedLanguages: Object.values(langMap).join(','),
    //       layout: window.google.translate.TranslateElement.InlineLayout.HORIZONTAL,
    //     },
    //     'google_translate_element'
    //   );
    // };

    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            autoDisplay: true,
            includedLanguages: 'en,zh-CN,km',
            layout:
              window.google.translate.TranslateElement.InlineLayout.HORIZONTAL,
          },
          'google_translate_element'
        );
      }
    };
  }, []);

  const handleLanguageChange = (lang: keyof typeof langMap) => {
    setSelectedLanguage(lang);
    localStorage.setItem('selectedLanguage', lang);
    // 1. set the cookie so on reload the page is translated
    const target = langMap[lang];
    document.cookie = [
      `googtrans=/en/${target}`,
      `expires=${new Date(Date.now() + 365*24e6).toUTCString()}`, // 1 year
      'path=/',
    ].join('; ');

    // 2. hide dropdown immediately
    document.getElementById('custom-language-dropdown')?.classList.add('hidden');

    // 3. reload after 3s so the widget has time to sync
    setTimeout(() => window.location.reload(), 2000);
  };

  return (
    <div>
      <div className="relative">
        <button
        className="flex items-center p rounded-md text-sm text-primary  px-1 py-2"
          onClick={() =>
            document
              .getElementById('custom-language-dropdown')
              ?.classList.toggle('hidden')
          }
        >
          {/* <span>{selectedLanguage}</span> */}
          {selectedLanguage === 'ENGLISH' ?  <Image src={usaIcon} alt="Language Icon" className="w-6 h-6 rounded-ful ml-2" /> : selectedLanguage === 'CHINESE' ?  <Image src={chinaIcon} alt="Language Icon" className="w-6 h-6 rounded-ful ml-2" /> :  <Image src={combodiaIcon} alt="Language Icon" className="w-6 h-6 rounded-ful ml-2" />}
         
          <Image src={dropdown}      alt="Dropdown Icon" className="w-3 h-3 ml-2" />
        </button>

        <div
          id="custom-language-dropdown"
          className="absolute left-0 -ml-5 z-10 w-full min-w-[110px] mt-2 bg-white border border-gray-300 rounded-md shadow-lg hidden"
        >
          {Object.keys(langMap).map((lang) => (
            <div
              key={lang}
              onClick={() => handleLanguageChange(lang as keyof typeof langMap)}
              className="px-6 py-2 cursor-pointer hover:bg-gray-100 text-sm"
            >
              {lang}
            </div>
          ))}
        </div>
      </div>

      {/* the container the Google script will replace—hide during SSR */}
      <div id="google_translate_element" className="hidden" suppressHydrationWarning />
    </div>
  );
};

export default GoogleTranslate;
