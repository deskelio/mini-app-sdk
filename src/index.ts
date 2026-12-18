import type { ComponentType, ReactNode, SVGAttributes } from 'react'

export interface MiniAppManifest {
    id: string;
    name: { en: string } & Partial<Record<string, string>>;
    Icon: (props: SVGAttributes<SVGElement> & { size?: string | number }) => ReactNode;
}

export type MiniAppEntryLoader = () => Promise<{ default: ComponentType }>;

export type MiniAppTranslationLoader = (language: string) => Promise<Record<string, unknown> | undefined>;
