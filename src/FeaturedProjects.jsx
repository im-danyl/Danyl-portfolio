import * as Dialog from '@radix-ui/react-dialog'
import { Play, X } from 'lucide-react'
import { CONFIG } from './config.js'
import './FeaturedProjects.css'

function FeaturedVideo({ id, title, isShort }) {
  const watchUrl = isShort
    ? `https://www.youtube.com/shorts/${id}`
    : `https://www.youtube.com/watch?v=${id}`

  return (
    <article>
      <Dialog.Root>
        <Dialog.Trigger className="featured-projects__thumbnail" aria-label={`Play ${title}`}>
          <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="featured-projects__play-overlay" aria-hidden="true">
            <span className="featured-projects__play-icon">
              <Play size={15} fill="currentColor" />
            </span>
          </span>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm" />
          <Dialog.Content
            className={`fixed top-1/2 left-1/2 z-[101] w-[calc(100%_-_2rem)] -translate-x-1/2 -translate-y-1/2 ${isShort ? 'featured-projects__short-dialog' : 'max-w-5xl'}`}
            aria-describedby={undefined}
          >
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
            <Dialog.Close className="absolute -top-12 right-0 rounded-full bg-white p-2 text-black shadow" aria-label="Close video">
              <X size={18} />
            </Dialog.Close>
            <iframe
              className={`w-full rounded-xl border border-white/10 bg-black ${isShort ? 'aspect-[9/16]' : 'aspect-video'}`}
              src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <div className="featured-projects__caption">
        <h4>{title}</h4>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${title} on YouTube`}
        >
          YouTube <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

export default function FeaturedProjects() {
  return (
    <section className="featured-projects" id="work" aria-labelledby="work-heading">
      <div className="featured-projects__inner">
        <div className="featured-projects__intro">
          <h2 id="work-heading">Featured Projects</h2>
          <p>Some of my favorite recent edits.</p>
        </div>
        {CONFIG.featuredProjects.map(({ id, title, format, videos }, index) => (
          <div className="featured-projects__group" id={id} key={title}>
            <div className="featured-projects__group-heading">
              <span className="featured-projects__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <span className="featured-projects__count">{String(videos.length).padStart(2, '0')} videos</span>
            </div>
            <div className="featured-projects__grid">
              {videos.map(video => <FeaturedVideo key={video.id} {...video} isShort={format === 'shorts'} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
