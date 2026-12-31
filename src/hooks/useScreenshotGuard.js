// src/hooks/useScreenshotGuard.js
// import { useEffect, useState, useCallback } from 'react';

//  function useScreenshotGuard() {
//   const [isBlack, setIsBlack] = useState(false);

//   const showBlack = useCallback((time = 1500) => {
//     setIsBlack(true);
//     setTimeout(() => setIsBlack(false), time);
//   }, []);

//   useEffect(() => {
//     const onKeyDown = (e) => {
//       const key = e.key?.toLowerCase();

//       // PrintScreen button
//       if (e.key === 'PrintScreen') {
//         e.preventDefault();
//         showBlack(2000);
//         navigator.clipboard?.writeText('').catch(() => {});
//       }

//       // Win + Shift + S  /  Ctrl + Shift + S
//       if ((e.metaKey || e.ctrlKey) && e.shiftKey && key === 's') {
//         showBlack(3000);
//       }

//       // Ctrl+P Print, Ctrl+S Save, Ctrl+C Copy
//       if ((e.ctrlKey || e.metaKey) && ['p', 's', 'c', 'u'].includes(key)) {
//         e.preventDefault();
//         showBlack(1500);
//       }
//     };

//     const onKeyUp = (e) => {
//       if (e.key === 'PrintScreen') {
//         showBlack(2000);
//         navigator.clipboard?.writeText('').catch(() => {});
//       }
//     };

//     // Tab change / dusri app khulna
//     const onVisibility = () => {
//       if (document.hidden) setIsBlack(true);
//       else setTimeout(() => setIsBlack(false), 500);
//     };

//     // Window se bahir click / screenshot tool khulna
//     const onBlur = () => setIsBlack(true);
//     const onFocus = () => setTimeout(() => setIsBlack(false), 500);

//     // Right click
//     const onContextMenu = (e) => {
//       e.preventDefault();
//       showBlack(800);
//     };

//     // Print se pehle
//     const onBeforePrint = () => setIsBlack(true);
//     const onAfterPrint = () => setIsBlack(false);

//     document.addEventListener('keydown', onKeyDown);
//     document.addEventListener('keyup', onKeyUp);
//     document.addEventListener('visibilitychange', onVisibility);
//     document.addEventListener('contextmenu', onContextMenu);
//     window.addEventListener('blur', onBlur);
//     window.addEventListener('focus', onFocus);
//     window.addEventListener('beforeprint', onBeforePrint);
//     window.addEventListener('afterprint', onAfterPrint);

//     return () => {
//       document.removeEventListener('keydown', onKeyDown);
//       document.removeEventListener('keyup', onKeyUp);
//       document.removeEventListener('visibilitychange', onVisibility);
//       document.removeEventListener('contextmenu', onContextMenu);
//       window.removeEventListener('blur', onBlur);
//       window.removeEventListener('focus', onFocus);
//       window.removeEventListener('beforeprint', onBeforePrint);
//       window.removeEventListener('afterprint', onAfterPrint);
//     };
//   }, [showBlack]);

//   return isBlack;
// }
// export default useScreenshotGuard;










// src/hooks/useScreenshotGuard.js
import { useEffect, useState, useCallback } from 'react';

 function useScreenshotGuard() {
  const [isBlack, setIsBlack] = useState(false);

  // Black screen band karne ke liye
  const hideBlack = useCallback(() => {
    setIsBlack(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase();

      // PrintScreen
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        setIsBlack(true);
        navigator.clipboard?.writeText('').catch(() => {});
      }

      // Win + Shift + S  /  Ctrl + Shift + S
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && key === 's') {
        // Yahan time nahi lagaya. Black screen ruki rahegi.
        setIsBlack(true);
      }

      // Ctrl+P, Ctrl+S, Ctrl+C, Ctrl+U
      if ((e.ctrlKey || e.metaKey) && ['p', 's', 'c', 'u'].includes(key)) {
        e.preventDefault();
        setIsBlack(true);
      }

      // Esc dabane se bhi band ho jaye
      if (e.key === 'Escape') {
        setIsBlack(false);
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'PrintScreen') {
        setIsBlack(true);
        navigator.clipboard?.writeText('').catch(() => {});
      }
    };

    // Tab change karne par black, wapas aane par khud nahi hategi
    const onVisibility = () => {
      if (document.hidden) setIsBlack(true);
    };

    // Dusri window / screenshot tool khulne par black
    const onBlur = () => setIsBlack(true);

    // Right click
    const onContextMenu = (e) => {
      e.preventDefault();
      setIsBlack(true);
    };

    const onBeforePrint = () => setIsBlack(true);

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('visibilitychange', onVisibility);
    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('blur', onBlur);
    window.addEventListener('beforeprint', onBeforePrint);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('beforeprint', onBeforePrint);
    };
  }, []);

  return { isBlack, hideBlack };
}
export default useScreenshotGuard;