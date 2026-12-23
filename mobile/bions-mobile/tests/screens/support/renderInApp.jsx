import { render } from '@testing-library/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppQueryProvider } from '../../../src/query/AppQueryProvider';
import { ThemeProvider } from '../../../src/theme';

const PHONE = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, right: 0, bottom: 34, left: 0 },
};

/**
 * Menggambar sebuah komponen di dalam provider yang sama dengan App.js.
 * @param {import('react').ReactElement} element
 */
export function renderInApp(element) {
  return render(
    <GestureHandlerRootView>
      <SafeAreaProvider initialMetrics={PHONE}>
        <AppQueryProvider>
          <ThemeProvider>{element}</ThemeProvider>
        </AppQueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>,
  );
}
