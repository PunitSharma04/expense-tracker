import { useEffect, useState } from "react";

export function useLocalStorage(key, initialData) {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const existingData = localStorage.getItem(key);

    if (!existingData || existingData === "undefined") {
      localStorage.setItem(key, JSON.stringify(initialData));
      setData(initialData);
    } else {
      const parsedData = JSON.parse(existingData);
      setData(parsedData);
    }
  }, []);

  const updateLocalStorage = (newData) => {
    if(typeof newData === 'function'){
        const value = newData(data);
        localStorage.setItem(key,JSON.stringify(value));
        setData(value);
    }
    else{
        localStorage.setItem(key,JSON.stringify(newData));
        setData(newData);
    }
  };

  return [data,updateLocalStorage];
}