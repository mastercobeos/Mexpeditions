export default {
  name: 'blogPost',
  title: 'Blog Post',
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
      name: 'excerpt',
      title: 'Excerpt',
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
    {
      name: 'author',
      title: 'Author',
      type: 'string',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Stories', value: 'stories' },
          { title: 'Guides', value: 'guides' },
          { title: 'Culture', value: 'culture' },
          { title: 'Food', value: 'food' },
          { title: 'Sustainability', value: 'sustainability' },
          { title: 'News', value: 'news' },
        ],
      },
    },
    {
      name: 'relatedState',
      title: 'Related state',
      type: 'reference',
      to: [{ type: 'state' }],
    },
    { name: 'publishedAt', title: 'Published at', type: 'datetime' },
    { name: 'readingMinutes', title: 'Reading minutes', type: 'number' },
    { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false },
  ],
  preview: {
    select: { title: 'title.en', subtitle: 'category', media: 'coverImage' },
  },
};
