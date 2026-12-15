import type { JSX } from 'react';
import type { Post } from 'types/Post';
import { generateHeaderGradient } from '../domain/headerGradient';
import type { EditorialPostDetail as EditorialPostDetailModel } from '../domain/postDetailTypes';
import ArchitectureVisual from './ArchitectureVisual';
import ConsultancyCta from './ConsultancyCta';
import PostHeader from './PostHeader';
import PostMdxContent from './PostMdxContent';
import PostSidebarToc from './PostSidebarToc';
import RecommendedReadings from './RecommendedReadings';
import SocialShareBar from './SocialShareBar';

interface EditorialPostDetailProps {
  detail: EditorialPostDetailModel;
  content: Post['content'];
}

export default function EditorialPostDetail({
  detail,
  content,
}: EditorialPostDetailProps): JSX.Element {
  const hasSidebar = detail.toc.length > 0 || Boolean(detail.repository);
  const headerGradient = generateHeaderGradient(detail.slug);

  return (
    <div className="min-h-screen pb-24 overflow-x-clip">
      <article>
        <div
          data-testid="post-header-backdrop"
          data-palette={headerGradient.paletteName}
          style={{ backgroundImage: headerGradient.backgroundImage }}
          className="pt-24 px-5 md:px-12 border-b border-outline-variant/35"
        >
          <div className="max-w-6xl mx-auto">
            <PostHeader detail={detail} />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 md:px-12">
          <ArchitectureVisual
            diagram={detail.architectureDiagram}
            coverImage={detail.coverImage}
            articleTitle={detail.title}
          />

          <div
            className={
              hasSidebar
                ? 'mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'
                : 'mt-12 max-w-3xl mx-auto'
            }
          >
            {hasSidebar ? (
              <div className="lg:col-span-3 min-w-0">
                <PostSidebarToc entries={detail.toc} repository={detail.repository} />
              </div>
            ) : null}

            <div className={hasSidebar ? 'lg:col-span-9 min-w-0' : 'min-w-0'}>
              <PostMdxContent content={content} />
              <SocialShareBar
                targets={detail.socialShareTargets}
                canonicalUrl={detail.canonicalUrl}
              />
            </div>
          </div>

          <RecommendedReadings articles={detail.recommendedArticles} />
          <ConsultancyCta />
        </div>
      </article>
    </div>
  );
}
