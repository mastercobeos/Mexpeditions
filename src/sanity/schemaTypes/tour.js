export default {
  name: 'tour',
  title: 'Tour',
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
      name: 'state',
      title: 'State',
      type: 'reference',
      to: [{ type: 'state' }],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Snorkeling', value: 'snorkeling' },
          { title: 'Cenotes', value: 'cenotes' },
          { title: 'Archaeological', value: 'archaeological' },
          { title: 'Nature', value: 'nature' },
          { title: 'Cultural', value: 'cultural' },
          { title: 'Adventure', value: 'adventure' },
          { title: 'Ceremonial', value: 'ceremonial' },
          { title: 'Multi-day Expedition', value: 'expedition' },
        ],
      },
    },
    {
      name: 'shortDescription',
      title: 'Short description (for cards)',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text', rows: 3 },
        { name: 'es', title: 'Español', type: 'text', rows: 3 },
      ],
    },
    {
      name: 'description',
      title: 'Full description',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'array', of: [{ type: 'block' }] },
        { name: 'es', title: 'Español', type: 'array', of: [{ type: 'block' }] },
      ],
    },
    {
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
        },
      ],
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'object',
      fields: [
        { name: 'hours', title: 'Hours', type: 'number' },
        { name: 'days', title: 'Days', type: 'number' },
      ],
    },
    {
      name: 'priceUsd',
      title: 'Price (USD)',
      type: 'number',
    },
    {
      name: 'maxGroupSize',
      title: 'Max group size',
      type: 'number',
    },
    {
      name: 'difficulty',
      title: 'Difficulty',
      type: 'string',
      options: {
        list: ['easy', 'moderate', 'challenging'],
      },
    },
    {
      name: 'included',
      title: 'What\'s included',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'array', of: [{ type: 'string' }] },
        { name: 'es', title: 'Español', type: 'array', of: [{ type: 'string' }] },
      ],
    },
    {
      name: 'notIncluded',
      title: 'What\'s not included',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'array', of: [{ type: 'string' }] },
        { name: 'es', title: 'Español', type: 'array', of: [{ type: 'string' }] },
      ],
    },
    {
      name: 'itinerary',
      title: 'Itinerary',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'time', title: 'Time / Step', type: 'string' },
            {
              name: 'title',
              title: 'Title',
              type: 'object',
              fields: [
                { name: 'en', title: 'English', type: 'string' },
                { name: 'es', title: 'Español', type: 'string' },
              ],
            },
            {
              name: 'description',
              title: 'Description',
              type: 'object',
              fields: [
                { name: 'en', title: 'English', type: 'text', rows: 2 },
                { name: 'es', title: 'Español', type: 'text', rows: 2 },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
    },
  ],
  preview: {
    select: { title: 'title.en', subtitle: 'state.name.en', media: 'heroImage' },
  },
};
