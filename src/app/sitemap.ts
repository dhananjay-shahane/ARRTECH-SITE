import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { SITE_URL } from '@/lib/site-config';
import { BLOG_POSTS } from '@/constants/blog';
import { PROJECTS } from '@/constants/projects';
import { SERVICES } from '@/constants/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const appDirectory = path.join(process.cwd(), 'src/app');
  const lastModified = process.env.NEXT_PUBLIC_BUILD_DATE || '2026-12-07T00:00:00.000Z';

  const routesSet = new Set<string>();

  // 1. Recursive scanner for static routes (folders with page.tsx)
  function scanDirectory(dir: string) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        // Skip dynamic segments, internal/private routes, assets, and hidden folders
        if (
          file.startsWith('[') ||
          file === 'assets' ||
          file === 'api' ||
          file === 'otp' ||
          file === 'admin' ||
          file.startsWith('.') ||
          file === 'node_modules'
        ) {
          continue;
        }
        scanDirectory(fullPath);
      } else if (file === 'page.tsx') {
        let route = path.relative(appDirectory, dir).replace(/\\/g, '/');
        route = route.replace(/\([^)]+\)\/?/g, '');
        route = route.trim();
        if (route && !route.startsWith('/')) {
          route = '/' + route;
        } else if (!route) {
          route = '/';
        }

        routesSet.add(route);
      }
    }
  }

  scanDirectory(appDirectory);

  // 2. Add dynamic blog post routes from central constant
  for (const post of BLOG_POSTS) {
    routesSet.add(`/blog/${post.slug}`);
  }

  // 3. Add dynamic solution routes handled by solutions/[slug]
  const solutionSlugs = [
    'citizen-identity',
    'border-control',
    'biometric-systems',
    'mobile-id',
    'enterprise-access',
    'payment-systems',
    'physical-access',
    'logical-access',
    'visitor-management',
    'time-attendance',
    'fleet-management',
    'asset-tracking',
    'rfid-solutions',
    'ble-beacons',
    'amr-systems',
    'warehouse-automation',
    'predictive-maintenance',
    'industrial-iot',
    'security-labels',
    'brand-protection',
    'document-security',
    'tax-stamps',
    'custom-holograms',
    'track-trace',
  ];
  for (const slug of solutionSlugs) {
    routesSet.add(`/solutions/${slug}`);
  }

  // 4. Add dynamic software product and service routes from constants
  const softwareSlugs = new Set<string>([
    ...PROJECTS.map((project) => project.slug),
    ...SERVICES.map((service) => service.slug),
  ]);
  for (const slug of softwareSlugs) {
    routesSet.add(`/software/${slug}`);
  }

  return Array.from(routesSet)
    .sort()
    .map((route) => {
      let priority = 0.6;
      let changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly';

      if (route === '/') {
        priority = 1.0;
        changeFrequency = 'daily';
      } else if (
        route === '/company' ||
        route === '/team' ||
        route === '/contact' ||
        route === '/projects' ||
        route === '/governance'
      ) {
        priority = 0.8;
        changeFrequency = 'weekly';
      } else if (route.startsWith('/software/') || route.startsWith('/solutions/')) {
        priority = 0.7;
        changeFrequency = 'weekly';
      } else if (route === '/blog' || route.startsWith('/blog/')) {
        priority = 0.65;
        changeFrequency = 'weekly';
      } else if (route === '/cookie-policy' || route === '/privacy-policy') {
        priority = 0.3;
        changeFrequency = 'yearly';
      }

      const cleanRoute = route === '/' ? '' : route;
      return {
        url: `${baseUrl}${cleanRoute}`,
        lastModified,
        changeFrequency,
        priority,
      };
    });
}
