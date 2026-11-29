// All editable copy is in src/content/content.json. Edit it from /admin (npm run dev).
// Words wrapped in *asterisks* render in italic serif.
import content from '../content/content.json'
// Imported instead of served from /public so the bundler fingerprints it.
import portrait from '../assets/venkatesh.jpg'

export const site = {
  ...content.site,
  socials: content.site.socials ?? [],
  photo: { src: portrait, small: portrait, alt: `${content.site.name}, Software Engineer`, width: 900, height: 1125 },
}

export const github = content.github ?? { username: 'itzv07' }
