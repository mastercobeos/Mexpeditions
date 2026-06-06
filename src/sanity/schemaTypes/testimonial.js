export default {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'authorName', title: 'Author name', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'authorOrigin', title: 'Author origin', type: 'string' },
    {
      name: 'quote',
      title: 'Quote',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text', rows: 4 },
        { name: 'es', title: 'Español', type: 'text', rows: 4 },
      ],
    },
    { name: 'rating', title: 'Rating (1-5)', type: 'number', validation: (Rule) => Rule.min(1).max(5) },
    {
      name: 'tour',
      title: 'Related tour',
      type: 'reference',
      to: [{ type: 'tour' }],
    },
    { name: 'featured', title: 'Featured', type: 'boolean', initialValue: false },
    { name: 'order', title: 'Order', type: 'number' },
  ],
  preview: {
    select: { title: 'authorName', subtitle: 'authorOrigin' },
  },
};
