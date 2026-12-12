import { useCallback, useEffect, useState } from 'react';
import { getLessonById } from '../data/curriculumIndex';
import { TechType } from '../types/curriculum';

export type AppRoute =
  | { page: 'home' }
  | { page: 'dashboard' }
  | { page: 'catalog'; tech: TechType; categoryId?: string }
  | { page: 'lesson'; tech: TechType; lessonId: string }
  | { page: 'playgrounds'; tab?: 'flexbox' | 'grid' | 'box-model' | 'effects' }
  | { page: 'quizzes'; tech?: TechType; categoryId?: string }
  | { page: 'cheatsheets' }
  | { page: 'paths' }
  | { page: 'learning-space' }
  | { page: 'contact' }
  | { page: 'not-found'; path: string; missingLessonId?: string };

export function parseLocation(pathname: string, search: string): AppRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const cat = params.get('cat') || undefined;

  if (cleanPath === '/' || cleanPath === '/index.html') {
    return { page: 'home' };
  }
  if (cleanPath === '/dashboard') {
    return { page: 'dashboard' };
  }
  if (cleanPath === '/html') {
    return { page: 'catalog', tech: 'html', categoryId: cat };
  }
  if (cleanPath === '/css') {
    return { page: 'catalog', tech: 'css', categoryId: cat };
  }
  if (cleanPath === '/javascript' || cleanPath === '/js') {
    return { page: 'catalog', tech: 'javascript', categoryId: cat };
  }
  if (cleanPath === '/playgrounds') {
    const tab = params.get('tab');
    const validTab =
      tab === 'flexbox' || tab === 'grid' || tab === 'box-model' || tab === 'effects'
        ? tab
        : undefined;
    return { page: 'playgrounds', tab: validTab };
  }
  if (cleanPath === '/quizzes') {
    const t = params.get('tech');
    const tech: TechType | undefined =
      t === 'html' || t === 'css' || t === 'javascript' ? t : undefined;
    return { page: 'quizzes', tech, categoryId: cat };
  }
  if (cleanPath === '/cheatsheets') {
    return { page: 'cheatsheets' };
  }
  if (cleanPath === '/paths') {
    return { page: 'paths' };
  }
  if (cleanPath === '/learning-space') {
    return { page: 'learning-space' };
  }
  if (cleanPath === '/contact') {
    return { page: 'contact' };
  }

  const lessonMatch = cleanPath.match(/^\/lesson\/(html|css|js|javascript)\/([^/]+)$/);
  if (lessonMatch) {
    const rawTech = lessonMatch[1];
    const tech: TechType = rawTech === 'js' ? 'javascript' : (rawTech as TechType);
    const lessonId = decodeURIComponent(lessonMatch[2]);
    const lesson = getLessonById(lessonId);
    if (!lesson || lesson.tech !== tech) {
      return { page: 'not-found', path: cleanPath, missingLessonId: lessonId };
    }
    return { page: 'lesson', tech, lessonId };
  }

  return { page: 'not-found', path: cleanPath };
}

export function buildLessonUrl(tech: TechType, lessonId: string): string {
  const seg = tech === 'javascript' ? 'js' : tech;
  return `/lesson/${seg}/${encodeURIComponent(lessonId)}`;
}

export function buildCatalogUrl(tech: TechType, categoryId?: string): string {
  const base = tech === 'javascript' ? '/javascript' : `/${tech}`;
  return categoryId ? `${base}?cat=${encodeURIComponent(categoryId)}` : base;
}

function getRouteSeo(route: AppRoute): { title: string; description: string } {
  switch (route.page) {
    case 'home':
      return {
        title: 'Tag Web — Interactive HTML, CSS & JavaScript Learning',
        description:
          'Free interactive web development learning platform for HTML, CSS, and JavaScript with live CodeMirror editor, playgrounds, quizzes, and offline cheatsheets.',
      };
    case 'dashboard':
      return {
        title: 'Learning Dashboard — Tag Web',
        description:
          'Explore all HTML tags, CSS properties, JavaScript topics, interactive playgrounds, cheatsheets, and quizzes from the Tag Web central dashboard.',
      };
    case 'catalog': {
      const label =
        route.tech === 'html' ? 'HTML Reference' : route.tech === 'css' ? 'CSS Reference' : 'JavaScript Learning Hub';
      return {
        title: `${label} — Tag Web`,
        description: `Browse organized ${label} lessons, interactive code examples, and beginner-friendly explanations on Tag Web.`,
      };
    }
    case 'lesson': {
      const lesson = getLessonById(route.lessonId);
      return {
        title: lesson ? `${lesson.title} — Tag Web` : 'Lesson — Tag Web',
        description: lesson?.subtitle || 'Interactive coding lesson on Tag Web.',
      };
    }
    case 'playgrounds':
      return {
        title: 'Interactive CSS Playgrounds — Tag Web',
        description:
          'Experiment visually with Flexbox, CSS Grid, Box Model Inspector, and Effects playgrounds in real time.',
      };
    case 'quizzes':
      return {
        title: 'Quizzes & Practice Engine — Tag Web',
        description:
          'Test your HTML, CSS, and JavaScript knowledge with instant explanations and practice mode.',
      };
    case 'cheatsheets':
      return {
        title: 'HTML Cheatsheets & PDF Downloads — Tag Web',
        description:
          'Browse and download offline-ready HTML cheatsheets for text, forms, tables, lists, and semantic media tags.',
      };
    case 'paths':
      return {
        title: 'Guided Learning Paths — Tag Web',
        description:
          'Follow structured beginner-to-intermediate learning paths for HTML, CSS, and JavaScript.',
      };
    case 'learning-space':
      return {
        title: 'Personal Learning Space — Tag Web',
        description:
          'Track completed lessons, bookmarks, recently viewed topics, and personal study notes locally in your browser.',
      };
    case 'contact':
      return {
        title: 'Contact Us — Tag Web',
        description: 'Get in touch with Hafiz Muhammad Adan regarding Tag Web.',
      };
    case 'not-found':
      return {
        title: 'Topic Not Found — Tag Web',
        description: 'The requested page or topic could not be found on Tag Web.',
      };
  }
}

export function useAppRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseLocation(window.location.pathname, window.location.search)
  );

  const navigate = useCallback((to: string) => {
    const targetUrl = new URL(to, window.location.origin);
    const nextPath = targetUrl.pathname + targetUrl.search;
    if (window.location.pathname + window.location.search !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(parseLocation(targetUrl.pathname, targetUrl.search));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const { title, description } = getRouteSeo(route);
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
  }, [route]);

  return { route, navigate };
}
