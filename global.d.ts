export {};

declare const AbaPayway: {
  checkout: () => void;
};

declare global {
  interface Window {
    // AbaPayway: {
    //   checkout: () => void
    // }
    abaCheckoutInclude: {
      checkout: () => void
     
    }
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: {
          new (
            options: {
              pageLanguage: string;
              autoDisplay: boolean;
              includedLanguages: string;
              layout: any;
            },
            id: string
          ): void;
          InlineLayout: {
            HORIZONTAL: any;
          };
        };
      };
    };
  }
}
