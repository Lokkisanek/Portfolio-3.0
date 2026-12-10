'use client';
import SectionTitle from '@/components/SectionTitle';
import { PLACEHOLDER_THUMB, PROJECTS } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import React, { useRef, useState, MouseEvent } from 'react';
import Project from './Project';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ProjectList = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const projectListRef = useRef<HTMLDivElement>(null);
    const imageContainer = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const { t } = useI18n();
    const [selectedProject, setSelectedProject] = useState<string | null>(
        PROJECTS[0].slug,
    );

    // update imageRef.current href based on the cursor hover position
    // also update image position
    useGSAP(
        (context, contextSafe) => {
            // show image on hover
            if (window.innerWidth < 768) {
                setSelectedProject(null);
                return;
            }

            const handleMouseMove = contextSafe?.((e: MouseEvent) => {
                if (!containerRef.current) return;
                if (!imageContainer.current) return;

                if (window.innerWidth < 768) {
                    setSelectedProject(null);
                    return;
                }

                const containerRect =
                    containerRef.current?.getBoundingClientRect();
                const imageRect =
                    imageContainer.current.getBoundingClientRect();
                const offsetTop = e.clientY - containerRect.y;

                // if cursor is outside the container, hide the image
                if (
                    containerRect.y > e.clientY ||
                    containerRect.bottom < e.clientY ||
                    containerRect.x > e.clientX ||
                    containerRect.right < e.clientX
                ) {
                    return gsap.to(imageContainer.current, {
                        duration: 0.3,
                        opacity: 0,
                    });
                }

                // only show preview when the active project has a real photo
                const hasPreview =
                    imageContainer.current.dataset.hasPreview === 'true';

                gsap.to(imageContainer.current, {
                    y: offsetTop - imageRect.height / 2,
                    duration: 1,
                    opacity: hasPreview ? 1 : 0,
                });
            }) as any;

            window.addEventListener('mousemove', handleMouseMove);

            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
            };
        },
        { scope: containerRef, dependencies: [containerRef.current] },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'top 80%',
                    toggleActions: 'restart none none reverse',
                    scrub: 1,
                },
            });

            tl.from(containerRef.current, {
                y: 150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    const handleMouseEnter = (slug: string) => {
        if (window.innerWidth < 768) {
            setSelectedProject(null);
            return;
        }

        const project = PROJECTS.find((p) => p.slug === slug);
        if (!project || project.thumbnail === PLACEHOLDER_THUMB) {
            setSelectedProject(null);
            if (imageContainer.current) {
                imageContainer.current.dataset.hasPreview = 'false';
                gsap.to(imageContainer.current, {
                    duration: 0.2,
                    opacity: 0,
                });
            }
            return;
        }

        setSelectedProject(slug);
        if (imageContainer.current) {
            imageContainer.current.dataset.hasPreview = 'true';
        }
    };

    const projectsWithPhotos = PROJECTS.filter(
        (p) => p.thumbnail !== PLACEHOLDER_THUMB,
    );
    const previewProject = PROJECTS.find((p) => p.slug === selectedProject);
    const showPreview =
        !!previewProject && previewProject.thumbnail !== PLACEHOLDER_THUMB;

    return (
        <section className="pb-section" id="selected-projects">
            <div className="container">
                <SectionTitle title={t.selectedProjects} />

                <div className="group/projects relative" ref={containerRef}>
                    {projectsWithPhotos.length > 0 && (
                        <div
                            className="max-md:hidden absolute right-0 top-0 z-[1] pointer-events-none w-[260px] xl:w-[420px] aspect-video overflow-hidden opacity-0"
                            ref={imageContainer}
                            data-has-preview={showPreview ? 'true' : 'false'}
                        >
                            {projectsWithPhotos.map((project) => (
                                <Image
                                    src={project.thumbnail}
                                    alt={project.title}
                                    width={840}
                                    height={473}
                                    className={cn(
                                        'absolute inset-0 transition-all duration-500 w-full h-full object-cover object-center',
                                        {
                                            'opacity-0':
                                                project.slug !==
                                                selectedProject,
                                        },
                                    )}
                                    ref={imageRef}
                                    key={project.slug}
                                />
                            ))}
                        </div>
                    )}

                    <div
                        className="flex flex-col max-md:gap-10"
                        ref={projectListRef}
                    >
                        {PROJECTS.map((project, index) => (
                            <Project
                                index={index}
                                project={project}
                                onMouseEnter={handleMouseEnter}
                                key={project.slug}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectList;
