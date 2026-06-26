import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'clientDelivery',
  title: 'Client Deliveries',
  type: 'document',
  fields: [
    defineField({
      name: 'clientName',
      title: 'Client Name',
      type: 'string',
      description: 'e.g., Aditya & Sneha',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eventType',
      title: 'Event Type',
      type: 'string',
      description: 'e.g., Wedding Film & Photos',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eventDate',
      title: 'Event Date',
      type: 'date',
      description: 'Date of the event',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'driveLink',
      title: 'Drive Link / URL',
      type: 'url',
      description: 'The link to Google Drive, Dropbox, or OneDrive folder',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isActive',
      title: 'Active / Published',
      type: 'boolean',
      description: 'Turn this ON to make it visible on the website. Turn it OFF to hide it.',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'clientName',
      subtitle: 'eventType',
    },
  },
})
