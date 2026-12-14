import { BookOpen, FolderOpen, Wrench } from 'lucide-react';
import type { JSX } from 'react';
import type {
  EditorialArticle,
  EditorialCategory,
  EditorialSectionConfig,
} from 'src/features/home/domain/editorialCategory';
import EditorialArticleCard from './EditorialArticleCard';
import EditorialProjectCard from './EditorialProjectCard';

interface EditorialCategorySectionProps {
  section: EditorialSectionConfig;
  articles: EditorialArticle[];
}

function renderSectionIcon(category: EditorialCategory): JSX.Element {
  if (category === 'proyectos') {
    return <FolderOpen className="w-4 h-4 text-primary-container" aria-hidden="true" />;
  }
  if (category === 'opinion') {
    return <BookOpen className="w-4 h-4 text-secondary" aria-hidden="true" />;
  }
  return <Wrench className="w-4 h-4 text-primary" aria-hidden="true" />;
}

export default function EditorialCategorySection({
  section,
  articles,
}: EditorialCategorySectionProps): JSX.Element {
  return (
    <div id={section.id} className="flex flex-col gap-4 scroll-mt-24">
      <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
        <div className="flex items-center gap-2.5">
          {renderSectionIcon(section.id)}
          <h2 className="font-sans text-lg font-semibold text-on-surface">{section.title}</h2>
        </div>
        <span className="font-mono text-xs text-on-surface-variant">{section.subtitle}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.map((article) =>
          section.id === 'proyectos' ? (
            <EditorialProjectCard key={article.slug} article={article} section={section} />
          ) : (
            <EditorialArticleCard key={article.slug} article={article} section={section} />
          ),
        )}
      </div>
    </div>
  );
}
