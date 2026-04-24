import { useState, useEffect } from 'react';

export const getItem = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch {
    return [];
  }
};

export const setItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const useLocalStorage = (key) => {
  const [data, setData] = useState(() => getItem(key));

  useEffect(() => {
    setItem(key, data);
  }, [key, data]);

  const add = (item) => {
    setData((prev) => [...prev, { ...item, id: Date.now().toString() }]);
  };

  const update = (id, updatedItem) => {
    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedItem } : item))
    );
  };

  const remove = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const getById = (id) => data.find((item) => item.id === id);

  return { data, setData, add, update, remove, getById };
};

