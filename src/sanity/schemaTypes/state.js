export default {
  name: 'state',
  title: 'State',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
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
      options: { source: 'name.en', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'region',
      title: 'Region',
      type: 'string',
      options: {
        list: [
          { title: 'Norte', value: 'norte' },
          { title: 'Bajío', value: 'bajio' },
          { title: 'Centro', value: 'centro' },
          { title: 'Pacífico', value: 'pacifico' },
          { title: 'Sur', value: 'sur' },
          { title: 'Sureste / Península', value: 'sureste' },
          { title: 'Golfo', value: 'golfo' },
        ],
      },
    },
    {
      name: 'tagline',
      title: 'Tagline',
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
        { name: 'en', title: 'English', type: 'text', rows: 5 },
        { name: 'es', title: 'Español', type: 'text', rows: 5 },
      ],
    },
    {
      name: 'heroImage',
      title: 'Hero image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
    },
    {
      name: 'capital',
      title: 'Capital',
      type: 'string',
    },
    {
      name: 'featured',
      title: 'Featured on home',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers show first',
    },
  ],
  preview: {
    select: { title: 'name.en', subtitle: 'region', media: 'heroImage' },
  },
};
