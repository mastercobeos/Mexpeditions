export default {
  name: 'attraction',
  title: 'Attraction',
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
      name: 'state',
      title: 'State',
      type: 'reference',
      to: [{ type: 'state' }],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'kind',
      title: 'Kind',
      type: 'string',
      options: {
        list: [
          { title: 'Archaeological site', value: 'archaeological' },
          { title: 'Natural wonder', value: 'natural' },
          { title: 'Beach', value: 'beach' },
          { title: 'City / Town', value: 'city' },
          { title: 'Museum', value: 'museum' },
          { title: 'Cenote', value: 'cenote' },
          { title: 'Cultural site', value: 'cultural' },
        ],
      },
    },
    {
      name: 'shortDescription',
      title: 'Short description',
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
      name: 'highlights',
      title: 'Highlights',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'array', of: [{ type: 'string' }] },
        { name: 'es', title: 'Español', type: 'array', of: [{ type: 'string' }] },
      ],
    },
    {
      name: 'openingHours',
      title: 'Opening hours',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string' },
        { name: 'es', title: 'Español', type: 'string' },
      ],
    },
    {
      name: 'bestTime',
      title: 'Best time to visit',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string' },
        { name: 'es', title: 'Español', type: 'string' },
      ],
    },
    {
      name: 'location',
      title: 'Location',
      type: 'geopoint',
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
    select: { title: 'name.en', subtitle: 'state.name.en', media: 'heroImage' },
  },
};
