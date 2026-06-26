import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'stat',
  title: 'Stats',
  type: 'document',
  fields: [
    defineField({
      name: 'number',
      title: 'Number Value',
      type: 'string',
      description: 'e.g., 500, 1200, 10',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'suffix',
      title: 'Suffix',
      type: 'string',
      description: 'e.g., + or Yrs',
      initialValue: '+',
    }),
    defineField({
      name: 'label',
      title: 'Label Text',
      type: 'string',
      description: 'e.g., WEDDINGS CAPTURED',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Sort order (lowest number first)',
      initialValue: 0,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'number',
    },
  },
})
