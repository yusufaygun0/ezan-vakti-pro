import { createContext, PropsWithChildren, useContext } from 'react';

import { AppTheme, lightTheme } from './theme';

const ThemeContext = createContext<AppTheme>(lightTheme);

type ThemeProviderProps = PropsWithChildren<{
  value: AppTheme;
}>;

export const ThemeProvider = ({ value, children }: ThemeProviderProps) => (
  <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
);

export const useAppTheme = () => useContext(ThemeContext);

