import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/** @returns {boolean} true selama app ada di depan (bukan di latar belakang atau pengalih aplikasi). */
export function useAppActive() {
  const [isActive, setActive] = useState(AppState.currentState !== 'background');
  useEffect(() => {
    const change = AppState.addEventListener('change', (next) => setActive(next === 'active'));
    return () => change.remove();
  }, []);
  return isActive;
}
