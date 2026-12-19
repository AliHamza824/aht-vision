'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Play } from 'lucide-react';
import { extractVimeoId, extractYouTubeId, isDirectVideo } from '@/lib/site';

interface VideoShowcaseProps {
  title: string;
  thumbnailUrl: string;
  videoUrl?: string | null;
  priority?: boolean;
  aspectClass?: string;
}

/**
 * High-speed click-to-play video facade: zero YouTube/Vimeo iframe bytes are
 * loaded until the visitor clicks Play, keeping Core Web Vitals near 100.
 */
export function VideoShowcase({
  title,
  thumbnailUrl,
  videoUrl,
  priority = false,
  aspectClass = 'aspect-video',
}: VideoShowcaseProps) {
  const [playing, setPlaying] = useState(false);

  const ytId = extractYouTubeId(videoUrl);
  const vimeoId = extractVimeoId(videoUrl);
  const mp4 = isDirectVideo(videoUrl);
  const hasPlayableVideo = Boolean(ytId || vimeoId || mp4);

  if (playing && hasPlayableVideo) {
    return (
      <div className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden bg-black border border-white/10`}>
        {ytId && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        )}
        {!ytId && vimeoId && (
          <iframe
            src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1`}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        )}
        {!ytId && !vimeoId && mp4 && videoUrl && (
          <video
            src={videoUrl}
            poster={thumbnailUrl}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 group`}>
      <Image
        src={thumbnailUrl}
        alt={title}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      {hasPlayableVideo && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-rose-600/90 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-[0_0_40px_rgba(225,29,72,0.5)] group-hover:scale-110 group-hover:bg-cyan-500 transition-all duration-300">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-white ml-1" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
