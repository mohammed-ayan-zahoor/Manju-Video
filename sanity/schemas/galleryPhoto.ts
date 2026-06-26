import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'galleryPhoto',
  title: 'Gallery Photos',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'theme',
      title: 'Theme Category',
      type: 'string',
      options: {
        list: [
          { title: 'Classic / Candid', value: 'classic' },
          { title: 'Themed Editorial', value: 'editorial' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title / Alt Text',
      type: 'string',
      description: 'Used for accessibility and hover description',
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
      title: 'title',
      subtitle: 'theme',
      media: 'image',
    },
  },
})
