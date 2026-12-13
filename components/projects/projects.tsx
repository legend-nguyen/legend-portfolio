"use client";

import {
  ALL_PROJECTS,
  ENTERPRISE_PROJECTS,
  PERSONAL_PROJECTS,
  type Project,
  type ProjectTab,
} from "@/components/projects/projects-data";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FadeIn } from "@/components/ui/motion-primitives";
import { ProjectMockupFrame } from "@/components/ui/project-mockup-frame";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/cn";
import { useTranslation } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/motion";
import { TRANSLATION_KEYS } from "@/shared/i18n";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  ImageIcon,
  KeyRound,
} from "lucide-react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ProjectTab>("personal");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [expandDemoAccess, setExpandDemoAccess] = useState(false);

  const openProjectModal = (id: string, showDemoAccess = false): void => {
    setExpandDemoAccess(showDemoAccess);
    setSelectedProjectId(id);
  };

  // Support deep links like /projects#hr from the home page Bento cards
  useEffect(() => {
    const openFromHash = (): void => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const enterpriseMatch = ENTERPRISE_PROJECTS.find((p) => p.id === hash);
      if (enterpriseMatch) {
        setActiveTab("enterprise");
        setSelectedProjectId(enterpriseMatch.id);
        return;
      }
      const personalMatch = PERSONAL_PROJECTS.find((p) => p.id === hash);
      if (personalMatch) {
        setActiveTab("personal");
        setSelectedProjectId(personalMatch.id);
      }
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const selectedProject = useMemo(
    () => ALL_PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const handleDialogOpenChange = (open: boolean): void => {
    if (!open) {
      setSelectedProjectId(null);
      setExpandDemoAccess(false);
      if (typeof window !== "undefined" && window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
    }
  };

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-4 pt-12 pb-8 text-center sm:pt-20 sm:pb-10">
            <h2 className="text-foreground type-title">
              {t(TRANSLATION_KEYS.projects.headline)}
            </h2>
            <p className="text-text-secondary type-lead max-w-[44ch]">
              {t(TRANSLATION_KEYS.projects.subheadline)}
            </p>
          </FadeIn>
        ) : null}

        {/* Primary Tabs: Personal Projects (default) & Enterprise Projects */}
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as ProjectTab)}
        >
          <div className="flex justify-start">
            <TabsList
              aria-label={t(TRANSLATION_KEYS.projects.tabs.ariaLabel)}
              className="flex-wrap justify-start"
            >
              <TabsTrigger value="personal">
                {t(TRANSLATION_KEYS.projects.tabs.personal)}
              </TabsTrigger>
              <TabsTrigger value="enterprise">
                {t(TRANSLATION_KEYS.projects.tabs.enterprise)}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="personal" className="mt-8">
            <ProjectGrid
              projects={PERSONAL_PROJECTS}
              prefersReducedMotion={prefersReducedMotion}
              onSelectProject={openProjectModal}
            />
          </TabsContent>

          <TabsContent value="enterprise" className="mt-8">
            <ProjectGrid
              projects={ENTERPRISE_PROJECTS}
              prefersReducedMotion={prefersReducedMotion}
              onSelectProject={openProjectModal}
            />
          </TabsContent>
        </Tabs>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="focus-ring group border-border-hairline bg-surface-1 text-foreground hover:border-border-subtle hover:bg-surface-2 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-medium tracking-tight transition-all duration-200 active:scale-[0.98]"
            >
              <span>{t(TRANSLATION_KEYS.projects.viewAll)}</span>
              <ArrowRight
                className="text-text-secondary group-hover:text-foreground h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>

      {/* Project Case Study Detail Dialog */}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={handleDialogOpenChange}
      >
        <DialogContent
          className="max-w-3xl"
          closeLabel={t(TRANSLATION_KEYS.projects.modal.close)}
        >
          {selectedProject ? (
            <ProjectDetailModalBody
              key={`${selectedProject.id}-${expandDemoAccess ? "demo" : "default"}`}
              project={selectedProject}
              defaultDemoAccessOpen={expandDemoAccess}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ProjectGrid({
  projects,
  prefersReducedMotion,
  onSelectProject,
}: {
  projects: readonly Project[];
  prefersReducedMotion: boolean;
  onSelectProject: (id: string, showDemoAccess?: boolean) => void;
}): ReactNode {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            id={project.id}
            layout={!prefersReducedMotion}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.28,
              ease: EASE,
            }}
            className="h-full"
          >
            <ProjectExplorerCard
              project={project}
              index={index}
              onSelect={() => onSelectProject(project.id, false)}
              onOpenDemoAccess={() => onSelectProject(project.id, true)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function ProjectExplorerCard({
  project,
  index,
  onSelect,
  onOpenDemoAccess,
}: {
  project: Project;
  index: number;
  onSelect: () => void;
  onOpenDemoAccess: () => void;
}): ReactNode {
  const { t } = useTranslation();
  const title = t(project.titleKey);
  const metaText = project.metaKey ? t(project.metaKey).trim() : "";
  const hasDemoCredentials = Boolean(
    project.demoCredentials?.username.trim() ||
    project.demoCredentials?.password.trim()
  );

  return (
    <SpotlightCard as="article" radius={320} className="group/card h-full">
      {/* Stretched button keeps card click & keyboard access without nesting <a> inside <button> */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`${title} — ${t(TRANSLATION_KEYS.projects.detailsCue)}`}
        className="focus-visible:outline-ring absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2"
      />

      <div className="pointer-events-none relative z-20 flex h-full flex-col gap-4 p-5 sm:p-6">
        {/* Card Header: Subtle Category Label + Quiet Details Cue */}
        <div className="flex items-center justify-between gap-2">
          <span className="type-meta text-text-muted truncate">
            {t(project.categoryLabelKey)}
            {metaText ? ` · ${metaText}` : ""}
          </span>

          <span className="type-meta text-text-muted group-hover/card:text-foreground inline-flex shrink-0 items-center gap-1 font-medium transition-colors duration-200">
            <span>{t(TRANSLATION_KEYS.projects.detailsCue)}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/card:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>

        {/* Matte Browser Mockup Preview */}
        <ProjectMockupFrame
          title={project.mockupUrl}
          aspectRatio={project.imageRatio}
        >
          <ProjectPreviewMedia
            project={project}
            priority={index < 2}
            sizes="(min-width: 768px) 48vw, 100vw"
            zoomOnHover
          />
        </ProjectMockupFrame>

        {/* Title (+ optional GitHub/Demo links), Concise 2-Line Summary & Monochrome Stack Tags */}
        <div className="flex flex-1 flex-col justify-between gap-4 pt-1">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              {project.logo?.trim() ? (
                <Image
                  src={project.logo.trim()}
                  alt=""
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className="border-border-hairline h-5.5 w-5.5 shrink-0 rounded-md border object-cover"
                />
              ) : null}
              <h3 className="text-foreground type-heading">{title}</h3>
              <ProjectExternalLinks
                title={title}
                githubUrl={project.githubUrl}
                demoUrl={project.demoUrl}
                onOpenDemoAccess={
                  hasDemoCredentials ? onOpenDemoAccess : undefined
                }
                className="pointer-events-auto"
              />
            </div>
            <p className="text-text-secondary type-body line-clamp-2">
              {t(project.summaryKey)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="outline" size="sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

function ProjectDetailModalBody({
  project,
  defaultDemoAccessOpen = false,
}: {
  project: Project;
  defaultDemoAccessOpen?: boolean;
}): ReactNode {
  const { t } = useTranslation();
  const title = t(project.titleKey);
  const metaText = project.metaKey ? t(project.metaKey).trim() : "";

  return (
    <>
      <DialogHeader>
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <Badge variant="outline" size="sm">
            {t(project.categoryLabelKey)}
          </Badge>
          {metaText ? (
            <Badge variant="secondary" size="sm">
              {metaText}
            </Badge>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.logo?.trim() ? (
            <Image
              src={project.logo.trim()}
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
              className="border-border-hairline h-6 w-6 shrink-0 rounded-md border object-cover"
            />
          ) : null}
          <DialogTitle>{title}</DialogTitle>
          <ProjectExternalLinks
            title={title}
            githubUrl={project.githubUrl}
            demoUrl={project.demoUrl}
          />
        </div>
        <DialogDescription>{t(project.descriptionKey)}</DialogDescription>
      </DialogHeader>

      <DialogBody className="space-y-6">
        {/* Enlarged Dashboard / Multi-Image Flip Preview */}
        <ProjectDetailGallery project={project} />

        {/* Discreet collapsible demo credentials (only when configured) */}
        {project.demoCredentials ? (
          <DemoCredentialsDisclosure
            credentials={project.demoCredentials}
            demoUrl={project.demoUrl}
            defaultOpen={defaultDemoAccessOpen}
          />
        ) : null}

        {/* Architectural Role & Key Business Impact */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border-border-hairline bg-surface-2/60 flex flex-col gap-1.5 rounded-xl border p-4">
            <span className="type-label text-foreground">
              {t(TRANSLATION_KEYS.projects.modal.roleHeading)}
            </span>
            <p className="text-text-secondary type-body">
              {t(project.roleKey)}
            </p>
          </div>

          <div className="border-border-hairline bg-surface-2/60 flex flex-col gap-1.5 rounded-xl border p-4">
            <span className="type-label text-foreground">
              {t(TRANSLATION_KEYS.projects.modal.impactHeading)}
            </span>
            <p className="text-text-secondary type-body">
              {t(project.impactKey)}
            </p>
          </div>
        </div>

        {/* Full Tech Stack */}
        <div className="flex flex-col gap-2.5">
          <span className="type-label text-foreground">
            {t(TRANSLATION_KEYS.projects.modal.stackHeading)}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {project.fullStack.map((tech) => (
              <Badge key={tech} variant="secondary" size="sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </DialogBody>

      <DialogFooter>
        <DialogClose className="focus-ring type-label border-border-hairline bg-surface-2 text-foreground hover:border-border-subtle hover:bg-surface-3 inline-flex h-9 cursor-pointer items-center justify-center rounded-full border px-4 transition-colors">
          {t(TRANSLATION_KEYS.projects.modal.close)}
        </DialogClose>
      </DialogFooter>
    </>
  );
}

function ProjectDetailGallery({ project }: { project: Project }): ReactNode {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const images = useMemo(() => {
    const list = (project.detailImages ?? [])
      .map((item) => item.trim())
      .filter(Boolean);
    if (list.length > 0) return list;
    const fallback = project.image?.trim();
    return fallback ? [fallback] : [];
  }, [project.detailImages, project.image]);

  const [[pageIndex, direction], setPageState] = useState<[number, number]>([
    0, 0,
  ]);

  if (images.length <= 1) {
    return (
      <ProjectMockupFrame
        title={project.mockupUrl}
        aspectRatio={16 / 10}
        vignette={false}
      >
        <ProjectPreviewMedia
          project={project}
          src={images[0]}
          sizes="(min-width: 768px) 720px, 95vw"
        />
      </ProjectMockupFrame>
    );
  }

  const total = images.length;
  const safeIndex = ((pageIndex % total) + total) % total;

  const paginate = (step: number): void => {
    setPageState(([prev]) => [(prev + step + total) % total, step]);
  };

  const goToIndex = (target: number): void => {
    if (target === safeIndex) return;
    setPageState([target, target > safeIndex ? 1 : -1]);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ): void => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      paginate(-1);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      paginate(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      paginate(-1);
    }
  };

  const pageVariants = prefersReducedMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          x: dir >= 0 ? "22%" : "-22%",
          rotateY: dir >= 0 ? -18 : 18,
          opacity: 0,
          scale: 0.98,
        }),
        center: {
          x: 0,
          rotateY: 0,
          opacity: 1,
          scale: 1,
        },
        exit: (dir: number) => ({
          x: dir >= 0 ? "-22%" : "22%",
          rotateY: dir >= 0 ? 18 : -18,
          opacity: 0,
          scale: 0.98,
        }),
      };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="focus-ring flex flex-col gap-3 rounded-xl outline-none"
    >
      <ProjectMockupFrame
        title={project.mockupUrl}
        aspectRatio={16 / 10}
        vignette={false}
        viewportClassName="cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        <div
          className="relative h-full w-full"
          style={{ perspective: "1200px" }}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={safeIndex}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.36,
                ease: EASE,
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              style={{
                transformOrigin:
                  direction >= 0 ? "left center" : "right center",
              }}
              className="absolute inset-0"
            >
              <Image
                src={images[safeIndex] ?? ""}
                alt={`${t(project.imageAltKey)} (${safeIndex + 1}/${total})`}
                fill
                quality={95}
                draggable={false}
                sizes="(min-width: 768px) 720px, 95vw"
                className="pointer-events-none object-cover object-top select-none"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </ProjectMockupFrame>

      {/* Gallery pagination controls */}
      <div className="flex items-center justify-between gap-3">
        <span className="type-meta text-text-muted">
          {safeIndex + 1} / {total}
        </span>

        <div className="flex items-center gap-1.5">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => goToIndex(idx)}
              aria-label={`${idx + 1} / ${total}`}
              aria-current={idx === safeIndex ? "true" : undefined}
              className={cn(
                "focus-ring h-1.5 cursor-pointer rounded-full transition-all duration-200",
                idx === safeIndex
                  ? "bg-foreground w-5"
                  : "bg-border-subtle hover:bg-text-muted w-1.5"
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label={t(TRANSLATION_KEYS.projects.modal.prevImage)}
            title={t(TRANSLATION_KEYS.projects.modal.prevImage)}
            className="focus-ring border-border-hairline bg-surface-2 text-text-secondary hover:border-border-subtle hover:text-foreground inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label={t(TRANSLATION_KEYS.projects.modal.nextImage)}
            title={t(TRANSLATION_KEYS.projects.modal.nextImage)}
            className="focus-ring border-border-hairline bg-surface-2 text-text-secondary hover:border-border-subtle hover:text-foreground inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectPreviewMedia({
  project,
  src,
  priority = false,
  sizes,
  zoomOnHover = false,
}: {
  project: Project;
  src?: string | undefined;
  priority?: boolean;
  sizes: string;
  zoomOnHover?: boolean;
}): ReactNode {
  const { t } = useTranslation();
  const imageSrc = (src ?? project.image)?.trim();

  if (imageSrc) {
    return (
      <Image
        src={imageSrc}
        alt={t(project.imageAltKey)}
        fill
        quality={95}
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-cover object-top",
          zoomOnHover &&
            "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.02]"
        )}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={t(project.imageAltKey)}
      className="bg-surface-2 text-text-muted flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center"
    >
      <div className="border-border-hairline bg-surface-1 flex h-10 w-10 items-center justify-center rounded-xl border">
        <ImageIcon className="h-5 w-5" aria-hidden="true" />
      </div>
      <span className="type-meta max-w-[28ch]">
        {t(TRANSLATION_KEYS.projects.placeholder.imagePending)}
      </span>
    </div>
  );
}

function DemoCredentialsDisclosure({
  credentials,
  demoUrl,
  defaultOpen = false,
}: {
  credentials: { username: string; password: string };
  demoUrl?: string | undefined;
  defaultOpen?: boolean;
}): ReactNode {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<
    "username" | "password" | null
  >(null);

  const username = credentials.username.trim();
  const password = credentials.password.trim();
  const demoHref = demoUrl?.trim();

  if (!username && !password) {
    return null;
  }

  const handleCopy = async (
    field: "username" | "password",
    value: string
  ): Promise<void> => {
    try {
      await navigator.clipboard?.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  return (
    <div className="border-border-hairline bg-surface-2/50 rounded-xl border">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="focus-ring hover:bg-surface-2/80 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="border-border-hairline bg-surface-1 text-text-secondary flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border">
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="type-label text-foreground">
              {t(TRANSLATION_KEYS.projects.demoAccess.title)}
            </span>
            <span className="type-meta text-text-muted truncate">
              {t(TRANSLATION_KEYS.projects.demoAccess.hint)}
            </span>
          </span>
        </span>

        <ChevronDown
          className={cn(
            "text-text-muted h-4 w-4 shrink-0 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen ? (
        <div className="border-border-hairline flex flex-col gap-2.5 border-t px-4 py-3.5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {username ? (
              <div className="border-border-hairline bg-surface-1 flex items-center justify-between gap-2 rounded-lg border px-3 py-2">
                <div className="min-w-0">
                  <div className="type-meta text-text-muted text-[0.75rem]">
                    {t(TRANSLATION_KEYS.projects.demoAccess.username)}
                  </div>
                  <code className="text-foreground block truncate font-mono text-xs">
                    {username}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy("username", username)}
                  aria-label={
                    copiedField === "username"
                      ? t(TRANSLATION_KEYS.projects.demoAccess.copied)
                      : t(TRANSLATION_KEYS.projects.demoAccess.copy)
                  }
                  title={
                    copiedField === "username"
                      ? t(TRANSLATION_KEYS.projects.demoAccess.copied)
                      : t(TRANSLATION_KEYS.projects.demoAccess.copy)
                  }
                  className="focus-ring text-text-muted hover:text-foreground hover:bg-surface-2 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors"
                >
                  {copiedField === "username" ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            ) : null}

            {password ? (
              <div className="border-border-hairline bg-surface-1 flex items-center justify-between gap-2 rounded-lg border px-3 py-2">
                <div className="min-w-0">
                  <div className="type-meta text-text-muted text-[0.75rem]">
                    {t(TRANSLATION_KEYS.projects.demoAccess.password)}
                  </div>
                  <code className="text-foreground block truncate font-mono text-xs">
                    {showPassword ? password : "••••••••"}
                  </code>
                </div>
                <div className="flex shrink-0 items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? t(TRANSLATION_KEYS.projects.demoAccess.hidePassword)
                        : t(TRANSLATION_KEYS.projects.demoAccess.showPassword)
                    }
                    title={
                      showPassword
                        ? t(TRANSLATION_KEYS.projects.demoAccess.hidePassword)
                        : t(TRANSLATION_KEYS.projects.demoAccess.showPassword)
                    }
                    className="focus-ring text-text-muted hover:text-foreground hover:bg-surface-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy("password", password)}
                    aria-label={
                      copiedField === "password"
                        ? t(TRANSLATION_KEYS.projects.demoAccess.copied)
                        : t(TRANSLATION_KEYS.projects.demoAccess.copy)
                    }
                    title={
                      copiedField === "password"
                        ? t(TRANSLATION_KEYS.projects.demoAccess.copied)
                        : t(TRANSLATION_KEYS.projects.demoAccess.copy)
                    }
                    className="focus-ring text-text-muted hover:text-foreground hover:bg-surface-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors"
                  >
                    {copiedField === "password" ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {demoHref ? (
            <div className="flex justify-end">
              <a
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring type-meta text-text-secondary hover:text-foreground inline-flex items-center gap-1.5 font-medium transition-colors"
              >
                <span>{t(TRANSLATION_KEYS.projects.demoAccess.openDemo)}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function ProjectExternalLinks({
  title,
  githubUrl,
  demoUrl,
  onOpenDemoAccess,
  className,
}: {
  title: string;
  githubUrl?: string | undefined;
  demoUrl?: string | undefined;
  onOpenDemoAccess?: (() => void) | undefined;
  className?: string | undefined;
}): ReactNode {
  const { t } = useTranslation();
  const githubHref = githubUrl?.trim();
  const demoHref = demoUrl?.trim();

  if (!githubHref && !demoHref && !onOpenDemoAccess) {
    return null;
  }

  const githubLabel = t(TRANSLATION_KEYS.projects.links.github, { title });
  const demoLabel = t(TRANSLATION_KEYS.projects.links.demo, { title });
  const demoAccountLabel = t(TRANSLATION_KEYS.projects.links.demoAccount, {
    title,
  });

  const linkClassName =
    "focus-ring text-text-muted hover:text-foreground hover:bg-surface-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition-colors duration-200";

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1", className)}>
      {githubHref ? (
        <a
          href={githubHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={githubLabel}
          title={githubLabel}
          className={linkClassName}
        >
          <GitHubIcon className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : null}

      {demoHref ? (
        <a
          href={demoHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={demoLabel}
          title={demoLabel}
          className={linkClassName}
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : null}

      {onOpenDemoAccess ? (
        <button
          type="button"
          onClick={onOpenDemoAccess}
          aria-label={demoAccountLabel}
          title={demoAccountLabel}
          className={linkClassName}
        >
          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </span>
  );
}

function GitHubIcon({
  className,
  "aria-hidden": ariaHidden,
}: {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.09.73-.28.73-.55v-1.84c-3.03.64-3.67-1.46-3.67-1.46-.55-1.29-1.28-1.65-1.28-1.65-.92-.65.1-.65.1-.65 1.1 0 1.73 1.1 1.73 1.1.92 1.65 2.57 1.2 3.21.92a2 2 0 0 1 .64-1.47c-2.47-.27-5.04-1.19-5.04-5.5 0-1.1.46-2.1 1.2-2.84a3.76 3.76 0 0 1 0-2.93s.91-.28 3.11 1.1c1.8-.49 3.7-.49 5.5 0 2.1-1.38 3.02-1.1 3.02-1.1a3.76 3.76 0 0 1 0 2.93c.83.74 1.2 1.74 1.2 2.94 0 4.21-2.57 5.13-5.04 5.4.45.37.82.92.82 2.02v3.03c0 .27.1.64.73.55A11 11 0 0 0 12 1.27Z" />
    </svg>
  );
}
