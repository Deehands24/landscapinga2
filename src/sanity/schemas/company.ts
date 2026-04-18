import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'company',
  title: 'Companies',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Business Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'verified',
      title: 'Verified',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'tier',
      title: 'Tier',
      type: 'string',
      options: {
        list: [
          { title: 'Free', value: 'free' },
          { title: 'Basic', value: 'basic' },
          { title: 'Pro', value: 'pro' },
          { title: 'Premium', value: 'premium' },
        ],
      },
      initialValue: 'free',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'services',
      title: 'Services',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Lawn Care & Mowing', value: 'lawn-care' },
          { title: 'Landscape Design', value: 'landscape-design' },
          { title: 'Mulching & Planting', value: 'mulching-planting' },
          { title: 'Snow Removal', value: 'snow-removal' },
          { title: 'Hardscaping', value: 'hardscaping' },
          { title: 'Irrigation Systems', value: 'irrigation' },
          { title: 'Weed Control', value: 'weed-control' },
          { title: 'Leaf Removal', value: 'leaf-removal' },
          { title: 'Tree & Shrub Trimming', value: 'trimming' },
          { title: 'Sod Installation', value: 'sod' },
        ],
      },
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
    }),
    defineField({
      name: 'address',
      title: 'Street Address',
      type: 'string',
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      initialValue: 'Ann Arbor',
    }),
    defineField({
      name: 'state',
      title: 'State',
      type: 'string',
      initialValue: 'MI',
    }),
    defineField({
      name: 'zip',
      title: 'ZIP Code',
      type: 'string',
    }),
    defineField({
      name: 'bbbRating',
      title: 'BBB Rating',
      type: 'string',
      options: {
        list: ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'NR'].map((r) => ({
          title: r,
          value: r,
        })),
      },
    }),
    defineField({
      name: 'yearsInBusiness',
      title: 'Years in Business',
      type: 'number',
    }),
    defineField({
      name: 'socialMedia',
      title: 'Social Media',
      type: 'object',
      fields: [
        { name: 'facebook', title: 'Facebook URL', type: 'url' },
        { name: 'instagram', title: 'Instagram URL', type: 'url' },
        { name: 'google', title: 'Google Business URL', type: 'url' },
        { name: 'yelp', title: 'Yelp URL', type: 'url' },
      ],
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'asset',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
            },
            { name: 'alt', title: 'Alt Text', type: 'string' },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
          preview: {
            select: { title: 'alt', media: 'asset' },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'city',
      media: 'photos.0.asset',
    },
  },
  orderings: [
    {
      title: 'Featured First',
      name: 'featuredDesc',
      by: [
        { field: 'featured', direction: 'desc' },
        { field: 'name', direction: 'asc' },
      ],
    },
  ],
})
