import { useState, useEffect } from "react";

export default function useDebouncedValue(input, delay = 500) {
  const [value, setValue] = useState(input);

  useEffect(() => {
    const timer = setTimeout(() => setValue(input), delay);
    return () => clearTimeout(timer);
  }, [input, delay]);

  return value;
}
