import { View } from 'react-native';
import { GestureDetector, useTapGesture } from 'react-native-gesture-handler';

/**
 * Bagian kartu yang bisa diketuk dua kali (guide v1.3 §6.4). Satu ketukan tidak melakukan apa-apa. Jangan membungkus
 * tombol: dua ketukan cepat di tombol akan dihitung oleh tombol dan oleh area ini. Selalu sediakan tombol yang terlihat
 * untuk aksi yang sama.
 *
 * @param {{ onDoubleTap: () => void, style?: any, children: import('react').ReactNode }} props
 * @returns {JSX.Element}
 */
export default function DoubleTapArea({ onDoubleTap, style, children }) {
  const doubleTap = useTapGesture({ numberOfTaps: 2, runOnJS: true, onActivate: () => onDoubleTap() });
  return (
    <GestureDetector gesture={doubleTap}>
      <View collapsable={false} style={style}>
        {children}
      </View>
    </GestureDetector>
  );
}
