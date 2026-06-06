export default {
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'es', title: 'Español', type: 'string', validation: (Rule) => Rule.required() },
      ],
    },
    {
      name: 'answer',
      title: 'Answer',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text', rows: 4 },
        { name: 'es', title: 'Español', type: 'text', rows: 4 },
      ],
    },
    {
      name: 'page',
      title: 'Page',
      type: 'string',
      options: {
        list: [
          { title: 'Home', value: 'home' },
          { title: 'Destinations', value: 'destinations' },
          { title: 'Tours', value: 'tours' },
          { title: 'About', value: 'about' },
        ],
      },
    },
    { name: 'order', title: 'Order', type: 'number' },
  ],
  preview: { select: { title: 'question.en', subtitle: 'page' } },
};
