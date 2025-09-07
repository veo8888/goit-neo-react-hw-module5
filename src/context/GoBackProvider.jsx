import { createContext, useState } from 'react';

const GoBackContext = createContext();

export function GoBackProvider({ children }) {
  const [backLink, setBackLink] = useState('/');

  return (
    <GoBackContext.Provider value={{ backLink, setBackLink }}>
      {children}
    </GoBackContext.Provider>
  );
}

export default GoBackContext;
