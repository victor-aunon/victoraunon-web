'use client';

import { useContext, type JSX, ViewTransition } from 'react';
import { QueryContext } from 'contexts/QueryContext';
import Image from 'next/image';
import Link from 'next/link';
import BorderGlowWrapper from 'components/ui/BorderGlow';
import PostDate from './PostDate';
import FallbackCover from './FallbackCover';
import type { PostMetadata } from 'types/Post';
import { Card, CardContent } from 'components/ui/card';
import { useI18n } from 'src/i18n/I18nProvider';

interface PostCardParams {
  postInfo: PostMetadata;
  isAnimated?: boolean;
}

export default function PostCard({ postInfo, isAnimated = false }: PostCardParams): JSX.Element {
  // QueryContext kept for any future query-dependent filtering at card level
  const { query: _query } = useContext(QueryContext);
  const { pathFor } = useI18n();

  return (
    <li className="list-none">
      <Link href={pathFor('posts', postInfo.slug)} className="block group h-full px-4">
        <BorderGlowWrapper isAnimated={isAnimated}>
          <Card className="h-full overflow-hidden border-zinc-800 bg-zinc-900 hover:border-zinc-600 transition-colors">
            {/* Cover image or fallback grain SVG */}
            <ViewTransition name={`post-cover-${postInfo.slug}`}>
              <div className="relative w-full h-48 overflow-hidden">
                {postInfo.imageUrl !== undefined ? (
                  <Image
                    src={postInfo.imageUrl}
                    alt={postInfo.slug}
                    fill={true}
                    style={{ objectFit: 'cover' }}
                    {...(postInfo.imageBlurUrl
                      ? {
                          placeholder: 'blur',
                          blurDataURL: postInfo.imageBlurUrl,
                        }
                      : {})}
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <FallbackCover
                    seed={
                      (postInfo.slug.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 100) +
                      1
                    }
                  />
                )}
              </div>
            </ViewTransition>

            <CardContent className="p-4 flex flex-col gap-2">
              <h2 className="text-xl font-semibold text-zinc-100 leading-snug line-clamp-2 group-hover:text-white transition-colors [word-spacing:0.2rem]">
                {postInfo.title}
              </h2>
              <div className="text-xs text-zinc-500">
                <PostDate date={postInfo.date} />
              </div>
              <p className="text-sm text-zinc-400 line-clamp-3">{postInfo.excerpt}</p>
            </CardContent>
          </Card>
        </BorderGlowWrapper>
      </Link>
    </li>
  );
}
