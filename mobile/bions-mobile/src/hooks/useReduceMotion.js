import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** @returns {boolean} true bila pengguna mengurangi gerakan di pengaturan HP; ikut berubah saat app terbuka. */
export function useReduceMotion() {
  const [isReduced, setReduced] = useState(false);
  useEffect(() => {
    let isMounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => isMounted && setReduced(value))
      .catch(() => {});
    const change = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => {
      isMounted = false;
      change.remove();
    };
  }, []);
  return isReduced;
}
