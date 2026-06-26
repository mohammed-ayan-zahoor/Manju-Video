import { groq } from 'next-sanity'

// Fetch site-wide settings (singleton)
export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  email,
  instagram,
  footerText,
  philosophyLabel,
  philosophyHeading,
  philosophyBody,
  philosophyImage,
  themesLabel,
  themesHeading,
  themesSubtext,
  themeCards[]{ title, image },
  ledTeaserLabel,
  ledTeaserHeading,
  ctaHeading,
  ctaSubtext,
  ctaButtonText
}`

// Fetch hero carousel slides
export const heroSlidesQuery = groq`*[_type == "heroSlide"] | order(order asc){
  _id,
  image,
  label,
  headline,
  ctaText
}`

// Fetch services list
export const servicesQuery = groq`*[_type == "service"] | order(order asc){
  _id,
  number,
  title,
  description
}`

// Fetch gallery photos
export const galleryPhotosQuery = groq`*[_type == "galleryPhoto"] | order(order asc){
  _id,
  image,
  theme,
  title
}`

// Fetch gallery videos
export const galleryVideosQuery = groq`*[_type == "galleryVideo"] | order(order asc){
  _id,
  thumbnail,
  title,
  videoUrl
}`

// Fetch LED wall patterns
export const ledPatternsQuery = groq`*[_type == "ledPattern"] | order(order asc){
  _id,
  image,
  name,
  dimensions
}`

// Fetch client reviews
export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc){
  _id,
  quote,
  authorName,
  authorInitial,
  eventType,
  year
}`

// Fetch stats strip
export const statsQuery = groq`*[_type == "stat"] | order(order asc){
  _id,
  number,
  suffix,
  label
}`

// Fetch active client deliveries
export const clientDeliveriesQuery = groq`*[_type == "clientDelivery" && isActive == true] | order(eventDate desc){
  _id,
  clientName,
  eventType,
  eventDate,
  driveLink
}`
