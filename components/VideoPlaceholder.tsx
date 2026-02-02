import React from 'react'
import type { VideoMetadata } from '@/lib/types'

interface VideoPlaceholderProps {
    metadata: VideoMetadata
}

const VideoPlaceholder: React.FC<VideoPlaceholderProps> = ({ metadata }) => {
    const isYouTube = (url: string) => {
        return url.includes('youtube.com') || url.includes('youtu.be')
    }

    const getYouTubeEmbedUrl = (url: string) => {
        let videoId = ''
        if (url.includes('v=')) {
            videoId = url.split('v=')[1].split('&')[0]
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1].split('?')[0]
        }
        return `https://www.youtube.com/embed/${videoId}`
    }

    if (metadata.url) {
        if (isYouTube(metadata.url)) {
            return (
                <div className="relative w-full aspect-video bg-[#000] border border-[#262626] rounded-xl overflow-hidden my-8">
                    <iframe
                        src={getYouTubeEmbedUrl(metadata.url)}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            )
        }

        return (
            <div className="relative w-full aspect-video bg-[#000] border border-[#262626] rounded-xl overflow-hidden my-8">
                <video
                    src={metadata.url}
                    controls
                    className="absolute inset-0 w-full h-full"
                />
            </div>
        )
    }

    return (
        <div className="relative w-full aspect-video bg-[#141414] border border-[#262626] rounded-xl overflow-hidden flex flex-col items-center justify-center my-8 group">
            {/* Play Icon Placeholder */}
            <div className="text-6xl mb-4 transition-transform group-hover:scale-110 duration-300 opacity-50">
                ▶️
            </div>

            {/* Primary Message */}
            <div className="text-xl font-medium text-[#fafafa] mb-2">
                Видео скоро появится
            </div>

            {/* Metadata Info */}
            <div className="text-sm text-[#a1a1a1] flex flex-col items-center gap-1 px-4 text-center">
                <div className="flex items-center gap-2">
                    <span>📹 {metadata.file}</span>
                    <span className="text-[#262626]">|</span>
                    <span>{metadata.duration}</span>
                </div>
                <div className="mt-1">{metadata.content}</div>
            </div>

            {/* Decorative corners for "premium" look */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#262626] opacity-30"></div>
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#262626] opacity-30"></div>
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#262626] opacity-30"></div>
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#262626] opacity-30"></div>
        </div>
    )
}

export default VideoPlaceholder
