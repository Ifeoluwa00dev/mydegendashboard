import { useState } from 'react';

export default function useSelectedToken() {
  const [selectedToken, setSelectedToken] = useState(null);

  const openToken = (token) => setSelectedToken(token);
  const closeToken = () => setSelectedToken(null);

  return { selectedToken, openToken, closeToken };
}
