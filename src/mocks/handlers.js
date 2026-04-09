import { http, HttpResponse } from 'msw';
import { initialPets } from './seedData';
import { generateId } from '../utils/helpers';

// In-memory store
let pets = [...initialPets];

export const handlers = [
  // GET all pets
  http.get('/api/pets', ({ request }) => {
    const url = new URL(request.url);
    const q = url.searchParams.get('q')?.toLowerCase() || '';
    const sort = url.searchParams.get('sort') || '';

    let result = q
      ? pets.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.ownerName.toLowerCase().includes(q)
        )
      : [...pets];

    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    return HttpResponse.json(result);
  }),

  // GET single pet
  http.get('/api/pets/:id', ({ params }) => {
    const pet = pets.find((p) => p.id === params.id);
    if (!pet) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(pet);
  }),

  // POST add pet
  http.post('/api/pets', async ({ request }) => {
    const body = await request.json();
    const newPet = { ...body, id: generateId() };
    pets.push(newPet);
    return HttpResponse.json(newPet, { status: 201 });
  }),

  // PUT edit pet
  http.put('/api/pets/:id', async ({ params, request }) => {
    const body = await request.json();
    const idx = pets.findIndex((p) => p.id === params.id);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    pets[idx] = { ...pets[idx], ...body };
    return HttpResponse.json(pets[idx]);
  }),

  // DELETE pet
  http.delete('/api/pets/:id', ({ params }) => {
    pets = pets.filter((p) => p.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),
];
