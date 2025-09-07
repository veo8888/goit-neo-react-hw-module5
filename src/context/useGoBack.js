import { useContext } from 'react';
import GoBackContext from './GoBackProvider.jsx';

export function useGoBack() {
  return useContext(GoBackContext);
}
