export type ViewScreen = 'home' | 'explore' | 'case-study';

interface DecorativeBlobsProps {
  variant: ViewScreen;
}

export function DecorativeBlobs({ variant }: DecorativeBlobsProps) {
  return (
    <>
      {/* Decorative Organic Top-Left Purple Blob */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-72 h-44 text-accent-purple opacity-90 z-0"
        viewBox="0 0 320 180"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H295C275 48 232 82 168 88C108 94 72 135 28 168C14 178 4 180 0 180V0Z"
          fill="currentColor"
        />
        <circle cx="242" cy="108" r="7" fill="currentColor" />
        <path
          d="M180 116C194 110 208 112 214 122"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {/* Top-Right Coral Loop & Lime Sparkle */}
      <svg
        className="pointer-events-none absolute top-28 right-4 md:right-12 w-36 h-36 text-accent-coral opacity-55 z-0"
        viewBox="0 0 140 140"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 92C38 42 74 28 84 58C92 82 54 96 58 64C62 32 104 20 124 44"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="114" cy="96" r="5" fill="currentColor" />
      </svg>

      {variant === 'home' && (
        <>
          {/* Decorative Organic Mid-Left Sky Splash */}
          <svg
            className="pointer-events-none absolute top-96 left-0 w-44 h-40 text-accent-sky opacity-75 z-0 hidden md:block"
            viewBox="0 0 180 160"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 16C44 10 82 32 94 68C104 98 136 106 164 134C140 152 84 160 0 160V16Z"
              fill="currentColor"
            />
            <circle cx="122" cy="52" r="5" fill="currentColor" />
          </svg>

          {/* Mid-Page Right Lime Zigzag & Purple Dot Cluster */}
          <svg
            className="pointer-events-none absolute top-[34%] right-0 w-44 h-44 text-accent-lime opacity-50 z-0"
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 32L58 54L30 80L66 104L36 132"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="112" cy="54" r="6" fill="currentColor" />
            <circle cx="96" cy="124" r="4" fill="currentColor" />
          </svg>

          {/* Featured Projects Left Coral Spark & Loop */}
          <svg
            className="pointer-events-none absolute top-[48%] left-0 w-48 h-48 text-accent-coral opacity-55 z-0"
            viewBox="0 0 190 190"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M-8 52C36 32 76 62 118 44C144 32 162 52 174 72"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M24 118L36 106L48 122L64 108L76 126"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="42" cy="152" r="5" fill="currentColor" />
          </svg>

          {/* Featured Projects Right Purple Splash & Scribble */}
          <svg
            className="pointer-events-none absolute top-[56%] right-0 w-52 h-52 text-accent-purple opacity-65 z-0"
            viewBox="0 0 210 210"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M210 24C164 28 134 56 128 96C122 134 92 154 58 176C94 192 152 196 210 196V24Z"
              fill="currentColor"
            />
            <path
              d="M24 64C48 44 82 54 74 82C66 108 36 96 52 72"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Skills & About Me Left Lime & Sky Scribble */}
          <svg
            className="pointer-events-none absolute top-[72%] left-0 w-52 h-52 text-accent-lime opacity-50 z-0"
            viewBox="0 0 210 210"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M-10 40C30 22 52 68 88 50C122 32 142 74 176 56"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M36 118L44 134L62 136L49 148L52 166L36 157L20 166L23 148L10 136L28 134L36 118Z"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <circle cx="94" cy="144" r="5" fill="currentColor" />
          </svg>

          {/* About Me Right Coral Loop & Star */}
          <svg
            className="pointer-events-none absolute bottom-56 right-2 md:right-6 w-44 h-44 text-accent-coral opacity-55 z-0"
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M22 128C46 72 96 56 108 92C118 122 74 134 80 96C86 58 134 42 160 68"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="136" cy="134" r="6" fill="currentColor" />
          </svg>

          {/* Lower-Right Sky Blob & Purple Spiral */}
          <svg
            className="pointer-events-none absolute bottom-20 right-0 w-52 h-52 text-accent-sky opacity-65 z-0 hidden md:block"
            viewBox="0 0 210 210"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M210 36C160 42 126 74 118 116C110 154 74 172 42 194C74 208 142 210 210 210V36Z"
              fill="currentColor"
            />
            <path
              d="M48 76C68 58 96 72 86 94C76 116 50 100 68 82"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Lower-Left Purple & Sky Scribble peeking above Footer */}
          <svg
            className="pointer-events-none absolute bottom-24 left-4 md:left-10 w-36 h-28 text-accent-purple opacity-55 z-0"
            viewBox="0 0 140 110"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 72C28 32 58 28 54 58C50 86 24 72 40 46C56 20 96 24 114 68"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}

      {variant !== 'home' && (
        <>
          {/* Mid-Page Left Sky Splash */}
          <svg
            className={`pointer-events-none absolute ${
              variant === 'explore' ? 'top-[46%]' : 'top-[44%]'
            } left-0 w-48 h-48 text-accent-sky opacity-65 z-0 hidden md:block`}
            viewBox="0 0 190 190"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 24C48 18 86 42 98 82C108 116 142 126 172 156C146 176 88 184 0 184V24Z"
              fill="currentColor"
            />
            <circle cx="132" cy="64" r="5" fill="currentColor" />
          </svg>

          {/* Mid-Page Right Purple Splash & Scribble */}
          <svg
            className="pointer-events-none absolute top-[58%] right-0 w-52 h-52 text-accent-purple opacity-60 z-0"
            viewBox="0 0 210 210"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M210 24C164 28 134 56 128 96C122 134 92 154 58 176C94 192 152 196 210 196V24Z"
              fill="currentColor"
            />
            <path
              d="M24 64C48 44 82 54 74 82C66 108 36 96 52 72"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Lower-Left Lime Zigzag & Star */}
          <svg
            className={`pointer-events-none absolute ${
              variant === 'explore' ? 'bottom-44' : 'bottom-32'
            } left-2 md:left-8 w-40 h-44 text-accent-lime opacity-45 z-0`}
            viewBox="0 0 160 180"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 24L44 46L20 72L52 94L26 122"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="96" cy="52" r="5" fill="currentColor" />
          </svg>
        </>
      )}
    </>
  );
}
