'use client';

import { ReactNode, useRef } from 'react';
import { Provider } from 'react-redux';
import { store } from './index';

/**
 * Wraps the app with the Redux store.
 * Must be a Client Component because react-redux uses React context.
 */
export default function StoreProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
