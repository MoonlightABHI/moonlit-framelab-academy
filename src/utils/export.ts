import type { AppState, PortfolioProject } from '../data/schema';

export function downloadText(filename: string, text: string, mime = 'text/plain') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function projectToMarkdown(project: PortfolioProject) {
  return `# ${project.title}\n\n- Category: ${project.category}\n- Date: ${project.date}\n- Self rating: ${project.selfRating}/100\n\n## Goal\n${project.goal}\n\n## Gear/settings used\n${project.gearSettings}\n\n## What I learned\n${project.whatILearned}\n\n## What went wrong\n${project.whatWentWrong}\n\n## What I will improve next time\n${project.nextImprovement}\n\n## Before/after comparison\n${project.beforeAfter}\n\n## Favorite shots\n${project.favoriteShots}\n\n## Best frame selection\n${project.bestFrameSelection}\n\n## AI critique prompt\n${project.aiCritiquePrompt}\n`;
}

export function stateToJson(state: AppState) {
  return JSON.stringify(state, null, 2);
}
