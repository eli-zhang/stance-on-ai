import { useCallback, useState } from 'react';

export default function useDistrict() {
  const [district, setDistrict] = useState(null);

  const selectDistrict = useCallback((value) => {
    setDistrict(value ? Number(value) : null);
  }, []);

  return { district, selectDistrict };
}
