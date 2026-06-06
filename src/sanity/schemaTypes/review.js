export default {
  name: 'review',
  title: 'Review',
  type: 'document',
  fields: [
    { name: 'authorName', title: 'Author name', type: 'string', validation: (Rule) => Rule.required() },
    { name: 'authorCountry', title: 'Author country', type: 'string' },
    { name: 'authorImage', title: 'Author image', type: 'image', options: { hotspot: true } },
    { name: 'rating', title: 'Rating (1-5)', type: 'number', validation: (Rule) => Rule.required().min(1).max(5) },
    {
      name: 'title',
      title: 'Review title',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string' },
        { name: 'es', title: 'Español', type: 'string' },
      ],
    },
    {
      name: 'body',
      title: 'Review body',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text', rows: 5 },
        { name: 'es', title: 'Español', type: 'text', rows: 5 },
      ],
    },
    {
      name: 'tour',
      title: 'Tour reviewed',
      type: 'reference',
      to: [{ type: 'tour' }],
    },
    { name: 'dateOfExperience', title: 'Date of experience', type: 'date' },
    { name: 'verified', title: 'Verified booking', type: 'boolean', initialValue: false },
    { name: 'featured', title: 'Featured on home', type: 'boolean', initialValue: false },
    { name: 'order', title: 'Order', type: 'number' },
  ],
  preview: {
    select: { title: 'authorName', subtitle: 'tour.title.en', rating: 'rating' },
    prepare({ title, subtitle, rating }) {
      return { title, subtitle: `${rating}★ — ${subtitle || ''}` };
    },
  },
};
