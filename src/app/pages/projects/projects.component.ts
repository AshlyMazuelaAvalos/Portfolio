import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import {
  ProjectDetailCardComponent,
  type ProjectTechnology,
} from '../../shared/components/project-detail-card/project-detail-card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectDetailCardComponent, TranslatePipe],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  readonly featuredProjects: readonly {
    titleKey: string;
    descriptionKey: string;
    designBriefKey?: string;
    asIsKey?: string;
    toBeKey?: string;
    hypothesisKey?: string;
    targetUsersKey?: string;
    keyOutcomeKey?: string;
    projectUrl?: string | null;
    designUrl?: string | null;
    imageUrl?: string;
    videoUrl?: string;
    technologies: readonly ProjectTechnology[];
  }[] = [
    {
      imageUrl: 'assets/images/projects/AgileFlow/agileflow.png',
      titleKey: 'sections.projects.projects.agileflow.title',
      descriptionKey: 'sections.projects.projects.agileflow.description',
      designBriefKey: 'sections.projects.projects.agileflow.designBrief',
      asIsKey: 'sections.projects.projects.agileflow.asIs',
      toBeKey: 'sections.projects.projects.agileflow.toBe',
      hypothesisKey: 'sections.projects.projects.agileflow.hypothesis',
      targetUsersKey: 'sections.projects.projects.agileflow.targetUsers',
      keyOutcomeKey: 'sections.projects.projects.agileflow.keyOutcome',
      projectUrl: 'https://github.com/AshlyMazuelaAvalos/audio-analysis',
      technologies: [
        { labelKey: 'labels.education' },
        { labelKey: 'labels.dataScience' },
        { labelKey: 'labels.projectManagement' },
      ],
    },
    {
      imageUrl: 'assets/images/projects/Modal/modal.png',
      titleKey: 'sections.projects.projects.modal.title',
      descriptionKey: 'sections.projects.projects.modal.description',
      designBriefKey: 'sections.projects.projects.modal.designBrief',
      asIsKey: 'sections.projects.projects.modal.asIs',
      toBeKey: 'sections.projects.projects.modal.toBe',
      hypothesisKey: 'sections.projects.projects.modal.hypothesis',
      targetUsersKey: 'sections.projects.projects.modal.targetUsers',
      keyOutcomeKey: 'sections.projects.projects.modal.keyOutcome',
      projectUrl: 'https://modal4se.vercel.app',
      technologies: [
        { labelKey: 'labels.figma', iconUrl: 'assets/icons/tech/figma.svg' },
        { labelKey: 'labels.react', iconUrl: 'assets/icons/tech/react.svg' },
        { labelKey: 'labels.tailwind', iconUrl: 'assets/icons/tech/tailwind.svg' },
        { labelKey: 'labels.typescript', iconUrl: 'assets/icons/tech/typescript.svg' },
      ],
    },
    {
      imageUrl: 'assets/images/projects/Turin/Turin.png',
      titleKey: 'sections.projects.projects.turin.title',
      descriptionKey: 'sections.projects.projects.turin.description',
      designBriefKey: 'sections.projects.projects.turin.designBrief',
      asIsKey: 'sections.projects.projects.turin.asIs',
      toBeKey: 'sections.projects.projects.turin.toBe',
      hypothesisKey: 'sections.projects.projects.turin.hypothesis',
      targetUsersKey: 'sections.projects.projects.turin.targetUsers',
      keyOutcomeKey: 'sections.projects.projects.turin.keyOutcome',
      designUrl:
        'https://www.figma.com/design/nPkzP7yxrpgAnmz65t94yT/turin?node-id=0-1&t=RmR81A59HU8G0Loa-1',
      technologies: [
        { labelKey: 'labels.figma', iconUrl: 'assets/icons/tech/figma.svg' },
        { labelKey: 'labels.flutter', iconUrl: 'assets/icons/tech/flutter.svg' },
        { labelKey: 'labels.aws', iconUrl: 'assets/icons/tech/aws.svg' },
      ],
    },
    {
      videoUrl: 'assets/images/videos/Portfoliovideo.mp4',
      titleKey: 'sections.projects.projects.portfolio.title',
      descriptionKey: 'sections.projects.projects.portfolio.description',
      designBriefKey: 'sections.projects.projects.portfolio.designBrief',
      asIsKey: 'sections.projects.projects.portfolio.asIs',
      toBeKey: 'sections.projects.projects.portfolio.toBe',
      hypothesisKey: 'sections.projects.projects.portfolio.hypothesis',
      targetUsersKey: 'sections.projects.projects.portfolio.targetUsers',
      keyOutcomeKey: 'sections.projects.projects.portfolio.keyOutcome',
      projectUrl: 'https://github.com/AshlyMazuelaAvalos/Portfolio',
      designUrl:
        'https://www.figma.com/design/qWKh9fXTeVbQkYUKafbsI5/Portafolio?node-id=2002-573&p=f&t=3fAO7GMsfCuU1ZWn-0',
      technologies: [
        { labelKey: 'labels.figma', iconUrl: 'assets/icons/tech/figma.svg' },
        { labelKey: 'labels.angular', iconUrl: 'assets/icons/tech/angular.svg' },
        { labelKey: 'labels.typescript', iconUrl: 'assets/icons/tech/typescript.svg' },
        { labelKey: 'labels.tailwind', iconUrl: 'assets/icons/tech/tailwind.svg' },
      ],
    },
  ];
}
