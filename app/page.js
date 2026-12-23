import { fetchGithubProjects } from '@/lib/github';
import PortfolioApp from './components/PortfolioApp';

export const revalidate = 3600;

export default async function Home() {
  const githubProjects = await fetchGithubProjects('ModerniMan', { revalidate });

  return <PortfolioApp githubProjects={githubProjects} />;
}
