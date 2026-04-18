import { Category } from '@/types/directory';

export const categories: Category[] = [
  {
    id: 'lawn-care',
    name: 'Lawn Care & Mowing in Ann Arbor',
    slug: 'lawn-care',
    description: 'Regular lawn mowing, edging, and maintenance services in Ann Arbor.',
  },
  {
    id: 'landscape-design',
    name: 'Landscape Design in Ann Arbor',
    slug: 'landscape-design',
    description: 'Custom landscape planning and installation for residential properties in Ann Arbor.',
  },
  {
    id: 'mulching-planting',
    name: 'Mulching & Planting in Ann Arbor',
    slug: 'mulching-planting',
    description: 'Seasonal planting, mulch installation, and garden bed maintenance in Ann Arbor.',
  },
  {
    id: 'snow-removal',
    name: 'Snow Removal in Ann Arbor',
    slug: 'snow-removal',
    description: 'Residential and commercial snow plowing and salting in Ann Arbor.',
  },
  {
    id: 'hardscaping',
    name: 'Hardscaping in Ann Arbor',
    slug: 'hardscaping',
    description: 'Patios, walkways, retaining walls, and outdoor structures in Ann Arbor.',
  },
  {
    id: 'irrigation',
    name: 'Irrigation Systems in Ann Arbor',
    slug: 'irrigation',
    description: 'Sprinkler system installation, repair, and seasonal maintenance in Ann Arbor.',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((cat) => cat.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((cat) => cat.id === id);
}
