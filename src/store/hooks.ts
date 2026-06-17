import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './index';

/**
 * Pre-typed hooks — use these instead of plain useDispatch / useSelector
 * so you never need to repeat the store types.
 *
 * Usage:
 *   const dispatch = useAppDispatch();
 *   const candidates = useAppSelector(s => s.candidates.list);
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
