import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Review Quote',
      type: 'text',
      description: 'The review text itself',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      description: 'e.g., Rahul & Priya',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorInitial',
      title: 'Author Initial',
      type: 'string',
      description: 'Single letter for badge, e.g., R',
      validation: (Rule) => Rule.required().max(2),
    }),
    defineField({
      name: 'eventType',
      title: 'Event Type / Location',
      type: 'string',
      description: 'e.g., Wedding at Udaipur',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'e.g., 2023 or 2024',
      initialValue: '2024',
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
      title: 'authorName',
      subtitle: 'eventType',
    },
  },
})
