import { useState, useEffect, useCallback } from 'react';

export function usePets(query = '', sort = '') {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPets = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (sort) params.set('sort', sort);
    const res = await fetch(`/api/pets?${params}`);
    setPets(await res.json());
    setLoading(false);
  }, [query, sort]);

  useEffect(() => { fetchPets(); }, [fetchPets]);

  return { pets, loading, refetch: fetchPets };
}

export async function getPet(id) {
  const res = await fetch(`/api/pets/${id}`);
  if (!res.ok) throw new Error('Pet not found');
  return res.json();
}

export async function savePet(data, id = null) {
  const res = await fetch(id ? `/api/pets/${id}` : '/api/pets', {
    method: id ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deletePet(id) {
  await fetch(`/api/pets/${id}`, { method: 'DELETE' });
}
