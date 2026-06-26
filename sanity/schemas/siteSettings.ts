import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'contact', title: 'Contact & Footer' },
    { name: 'philosophy', title: 'Philosophy Section' },
    { name: 'themes', title: 'Themes Section' },
    { name: 'ledTeaser', title: 'LED Wall Teaser' },
    { name: 'cta', title: 'CTA Band' },
  ],
  fields: [
    // ── Contact & Footer ──────────────────────────────────────────────────
    defineField({
      name: 'email',
      title: 'Contact Email',
      type: 'string',
      group: 'contact',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram Handle',
      type: 'string',
      group: 'contact',
      description: 'e.g., @manju_video',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'footerText',
      title: 'Footer Text',
      type: 'text',
      group: 'contact',
      description: 'Copyright notice or generic footer text',
    }),

    // ── Philosophy Split Section ──────────────────────────────────────────
    defineField({
      name: 'philosophyLabel',
      title: 'Philosophy — Eyebrow Label',
      type: 'string',
      group: 'philosophy',
      description: 'Small uppercase label above the heading (e.g. "Our Philosophy")',
      initialValue: 'Our Philosophy',
    }),
    defineField({
      name: 'philosophyHeading',
      title: 'Philosophy — Heading',
      type: 'string',
      group: 'philosophy',
      description: 'Main heading. Use "|" to mark the italic word, e.g. "Capturing moments that last a |lifetime|"',
      initialValue: 'Capturing moments that last a |lifetime|',
    }),
    defineField({
      name: 'philosophyBody',
      title: 'Philosophy — Body Text',
      type: 'text',
      group: 'philosophy',
      initialValue: "Great photography is about more than the perfect shot. It's about the feeling it evokes — years from now, when you look back and relive the moment exactly as it was.",
    }),
    defineField({
      name: 'philosophyImage',
      title: 'Philosophy — Right-side Image',
      type: 'image',
      group: 'philosophy',
      options: { hotspot: true },
      description: 'The image shown on the right side of the philosophy split section',
    }),

    // ── Themes Section ────────────────────────────────────────────────────
    defineField({
      name: 'themesLabel',
      title: 'Themes — Eyebrow Label',
      type: 'string',
      group: 'themes',
      initialValue: 'Candidate Gallery',
    }),
    defineField({
      name: 'themesHeading',
      title: 'Themes — Heading',
      type: 'string',
      group: 'themes',
      initialValue: 'Explore our themes',
    }),
    defineField({
      name: 'themesSubtext',
      title: 'Themes — Subtext',
      type: 'text',
      group: 'themes',
      initialValue: 'Two curated styles to present your best, most authentic self — whether you prefer classic elegance or a contemporary editorial look.',
    }),
    defineField({
      name: 'themeCards',
      title: 'Themes — Cards',
      type: 'array',
      group: 'themes',
      description: 'Add up to 4 theme cards. Each has a title and image.',
      of: [
        {
          type: 'object',
          name: 'themeCard',
          title: 'Theme Card',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
          ],
          preview: {
            select: { title: 'title', media: 'image' },
          },
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),

    // ── LED Wall Teaser ───────────────────────────────────────────────────
    defineField({
      name: 'ledTeaserLabel',
      title: 'LED Teaser — Eyebrow Label',
      type: 'string',
      group: 'ledTeaser',
      initialValue: 'LED Wall Rental',
    }),
    defineField({
      name: 'ledTeaserHeading',
      title: 'LED Teaser — Heading',
      type: 'string',
      group: 'ledTeaser',
      initialValue: 'Make your event unforgettable',
    }),

    // ── CTA Band ──────────────────────────────────────────────────────────
    defineField({
      name: 'ctaHeading',
      title: 'CTA — Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to create something beautiful?',
    }),
    defineField({
      name: 'ctaSubtext',
      title: 'CTA — Subtext',
      type: 'text',
      group: 'cta',
      initialValue: "Whether it's a wedding, corporate function, or a candidate shoot — let's talk about how we can make it extraordinary.",
    }),
    defineField({
      name: 'ctaButtonText',
      title: 'CTA — Button Text',
      type: 'string',
      group: 'cta',
      initialValue: 'Book a Session Now ↗',
    }),
  ],
})
