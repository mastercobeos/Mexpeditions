export default {
  name: 'guide',
  title: 'Travel Guide',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'es', title: 'Español', type: 'string', validation: (Rule) => Rule.required() },
      ],
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title.en', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'summary',
      title: 'Summary',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text', rows: 3 },
        { name: 'es', title: 'Español', type: 'text', rows: 3 },
      ],
    },
    {
      name: 'body',
      title: 'Body',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'array', of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }] },
        { name: 'es', title: 'Español', type: 'array', of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }] },
      ],
    },
    {
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
      validation: (Rule) => Rule.required(),
    },
    { name: 'durationDays', title: 'Duration (days)', type: 'number' },
    {
      name: 'states',
      title: 'States covered',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'state' }] }],
    },
    {
      name: 'relatedTours',
      title: 'Related tours',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'tour' }] }],
    },
    { name: 'publishedAt', title: 'Published at', type: 'datetime' },
    { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false },
    { name: 'order', title: 'Order', type: 'number' },
  ],
  preview: {
    select: { title: 'title.en', subtitle: 'summary.en', media: 'coverImage' },
  },
};
