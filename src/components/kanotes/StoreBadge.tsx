import { T } from './T'

export const PLAY_URL =
  'https://play.google.com/store/apps/details?id=app.kanotes'

/** The Google Play button. */
export function StoreBadge({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? 'k-store k-store--center' : 'k-store'}>
      <a className="k-play" href={PLAY_URL}>
        <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true">
          <path
            fill="currentColor"
            d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5Z"
          />
        </svg>
        <T vi="Tải trên Google Play" en="Get it on Google Play" />
      </a>
    </div>
  )
}
