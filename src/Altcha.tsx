"use client";

import {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';

interface AltchaProps {
  onStateChange?: (ev: Event | CustomEvent) => void;
}

const Altcha = forwardRef<{ value: string | null }, AltchaProps>(
  ({ onStateChange }, ref) => {
    const widgetRef = useRef<HTMLElement>(null);
    const [value, setValue] = useState<string | null>(null);

    useImperativeHandle(ref, () => ({
      get value() {
        return value;
      },
    }), [value]);

    useEffect(() => {
      // Dynamically import altcha so that it only runs on the client.
      import('altcha');

      const handleStateChange = (ev: Event | CustomEvent) => {
        // console.log("ev ", JSON.stringify(ev));

        if ('detail' in ev) {
          // console.log("ev.detail.payload", JSON.stringify(ev.detail.payload));
          setValue(ev.detail.payload || null);
          onStateChange?.(ev);
        }
      };

      const { current } = widgetRef;
      if (current) {
        current.addEventListener('statechange', handleStateChange);
        return () =>
          current.removeEventListener('statechange', handleStateChange);
      }
    }, [onStateChange]);

    return (
      <altcha-widget
        ref={widgetRef}
        style={{
          '--altcha-max-width': '100%',
        }}
        debug
        test
      ></altcha-widget>
    );
  },
);

export default Altcha;
