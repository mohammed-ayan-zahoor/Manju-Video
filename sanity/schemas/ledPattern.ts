import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'ledPattern',
  title: 'LED Wall Patterns',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Pattern Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Pattern Name',
      type: 'string',
      description: 'e.g., GEOMETRIC WAVE',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dimensions',
      title: 'Standard Dimensions',
      type: 'string',
      description: 'e.g., 12 x 8 FT or 16 x 9 FT',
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
      title: 'name',
      subtitle: 'dimensions',
      media: 'image',
    },
  },
})
