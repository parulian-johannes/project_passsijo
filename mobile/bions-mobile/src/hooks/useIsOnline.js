import { useSyncExternalStore } from 'react';
import { onlineManager } from '@tanstack/react-query';

const subscribe = (onChange) => onlineManager.subscribe(onChange);
const read = () => onlineManager.isOnline();

/** @returns {boolean} false selama HP tidak tersambung ke jaringan (NetInfo, src/query/AppQueryProvider). */
export const useIsOnline = () => useSyncExternalStore(subscribe, read, read);
