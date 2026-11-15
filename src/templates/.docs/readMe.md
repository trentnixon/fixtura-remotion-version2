# Folder Overview

Templates define composable video composition blueprints. Variants extend a base layout and theme to produce different branded looks while sharing a common contract for assets, settings, and animations.

## Skill

- `../../../../../home/.cursor/skills/repos/remotion/architecture/fixtura-remotion-templates-folder-structure/references/guide.md` – Implementation guidance for templates and variants
- `../../../../../home/.cursor/skills/repos/remotion/architecture/fixtura-remotion-templates-base-folder/references/guide.md` – BaseTemplate, provider stack, extension points
- `../../../../../home/.cursor/skills/repos/remotion/workflows/fixtura-remotion-create-template-variant/references/guide.md` – Step-by-step workflow for creating new variants

## Files

- `templateRegistrationManifest.ts`: authoritative Registry ID list, composition export keys, and optional preview publish chunks
- `templateShellComponents.tsx` / `templatePreviewLoaders.ts`: shell registry and lazy preview imports (keys enforced by manifest tests)
- `registry.tsx`: builds `templateRegistry` from the manifest + shell components
- `.docs/HowToCreateANewVariation.md`: step-by-step guide for creating a new variant
- `.docs/how-to.md`: detailed how-to for variant creation, theming, and integration

## Child Modules

- **`base/`**: [base/.docs/readMe.md](../base/.docs/readMe.md) — foundational layout, shared components, theme contract
- **`types/`**: [types/.docs/readMe.md](../types/.docs/readMe.md) — TemplateThemeConfig, settingsConfig, AssetConfig, AnimationConfig
- **`variants/`**: [variants/.docs/readMe.md](../variants/.docs/readMe.md) — concrete template implementations (basic, classic, brickwork, etc.)

## Relations

- Parent folder: [../../README.md](../../README.md) (project root)
- Key dependencies: uses `src/components` for primitives; integrates with `src/core` types and utils
- Consumed by: compositions under `src/compositions/*` select variants via `registry`

## Dependencies

- Internal: `base`, `types`, `variants`
- External: Remotion, React, TailwindCSS (styles), project-specific utilities
