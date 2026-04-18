import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'article',
  title: 'Articles',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedDate',
      title: 'Published Date',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Landscaping Tips', value: 'landscaping-tips' },
          { title: 'Lawn Care Guides', value: 'lawn-care-guides' },
          { title: 'Seasonal Advice', value: 'seasonal-advice' },
          { title: 'Local Guides', value: 'local-guides' },
          { title: 'How-To', value: 'how-to' },
          { title: 'Industry News', value: 'industry-news' },
        ],
      },
    }),
    defineField({
      name: 'strategicPurpose',
      title: 'Strategic Purpose',
      type: 'string',
      options: {
        list: [
          { title: 'SEO / Traffic', value: 'seo' },
          { title: 'Lead Gen', value: 'lead-gen' },
          { title: 'Brand Authority', value: 'brand-authority' },
          { title: 'Directory Support', value: 'directory-support' },
        ],
      },
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image / Media',
      type: 'object',
      fields: [
        {
          name: 'mediaType',
          title: 'Media Type',
          type: 'string',
          options: {
            list: [
              { title: 'Image', value: 'image' },
              { title: 'Video', value: 'video' },
            ],
          },
          initialValue: 'image',
        },
        {
          name: 'image',
          title: 'Image',
          type: 'object',
          hidden: ({ parent }: { parent?: { mediaType?: string } }) =>
            parent?.mediaType !== 'image',
          fields: [
            {
              name: 'asset',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
            },
            { name: 'alt', title: 'Alt Text', type: 'string' },
          ],
        },
        {
          name: 'video',
          title: 'Video',
          type: 'object',
          hidden: ({ parent }: { parent?: { mediaType?: string } }) =>
            parent?.mediaType !== 'video',
          fields: [
            { name: 'asset', title: 'Video File', type: 'file' },
            { name: 'alt', title: 'Alt Text', type: 'string' },
            {
              name: 'posterImage',
              title: 'Poster Image',
              type: 'image',
              options: { hotspot: true },
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'H4', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
              { title: 'Underline', value: 'underline' },
              { title: 'Code', value: 'code' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  { name: 'href', type: 'url', title: 'URL' },
                  {
                    name: 'blank',
                    type: 'boolean',
                    title: 'Open in new tab',
                    initialValue: false,
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
        },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'metaTitle', title: 'Meta Title', type: 'string' },
        { name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 2 },
        { name: 'ogImage', title: 'OG Image', type: 'image' },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedDate',
      media: 'mainImage.image.asset',
    },
    prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
      return {
        title: title || 'Untitled',
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString() : 'No date',
      }
    },
  },
  orderings: [
    {
      title: 'Newest First',
      name: 'publishedDateDesc',
      by: [{ field: 'publishedDate', direction: 'desc' }],
    },
  ],
})
