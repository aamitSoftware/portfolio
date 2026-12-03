import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg } from '../../lib/og';
import { getProjects, isInRegister } from '../../lib/projects';
import { site } from '../../lib/site';

export const getStaticPaths = (async () => {
  const projects = await getProjects();
  return [
    {
      params: { path: 'index' },
      props: {
        title: 'Amit Asher',
        subtitle: 'Backend / full-stack engineer.',
        inRegister: true,
        label: new URL(site.url).host,
      },
    },
    ...projects.map((p) => ({
      params: { path: `work/${p.id}` },
      props: { title: p.data.title, subtitle: p.data.summary, inRegister: isInRegister(p.data.status) },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as Parameters<typeof renderOg>[0]);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
