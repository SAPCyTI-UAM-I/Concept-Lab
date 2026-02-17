# Research Log: UI Look & Feel Spike
**Date:** 2026-02-17
**Author:** Antigravity Agent
**Context:** Docs/visionDocs/HU, Context/Manual de usuario

## 1. Problem
 The SAPCyTI system requires a modernization of its visual interface to reflect a professional academic standard while maintaining usability for Coordinators and Professors. The current "Look & Feel" needs to be defined to support future development.

## 2. Hypothesis
Adopting a "Clean Professional" aesthetic using **Tailwind CSS** with a **Slate (Neutral) + Red (UAM Identity)** color palette, combined with a modular component architecture, will result in a highly maintainable and consistently designed user interface that meets user needs.

## 3. Methodology
- **Analysis**: Reviewed existing HUs (HU-01, h-HU-01, g-HU-01) to identify key UI patterns (Forms, Tables, Dashboards).
- **Design System**: 
    - Configured `tailwind.config.js` with a custom `brand` color palette based on UAM red.
    - Used `Inter` font for modern readability.
- **Implementation**:
    - Created core components: `Button` (variants), `Input` (floating labels style), `Card` (content containers), and `Layout` (Sidebar navigation).
    - Developed specific views based on User Stories:
        - **LoginView** (HU-01): Clean authentication card.
        - **DashboardView**: Role-specific overview with KPIs.
        - **ProjectFormView** (h-HU-01): Form for creating research projects.
        - **SeminarPlanningView** (g-HU-01): Interactive list for managing seminar slots.

## 4. Assumptions & Constraints
- **Icons**: Due to environment restrictions preventing `npm install`, standard SVG icons were implemented directly within specific components (`Layout`, `DashboardView`) instead of importing a library like `lucide-react`. This ensures the project runs visually without external dependencies.
- **Routing**: A simple state-based router (`currentView`) was implemented in `App.jsx` to demonstrate navigation without requiring `react-router-dom`.
- **Branding**: Used a "Slate-900" for the primary navigation to convey professionalism, with "Red-700" as the accent color to align with UAM identity assumptions.

## 5. Conclusions
- The simplified design system allows for rapid prototyping of complex administrative screens.
- The Card/Container pattern effectively organizes information for the dashboard and list views.
- The proposed "Look & Feel" successfully handles the density of information required for academic management (lists of students, planning grids) without clutter.

## 6. Next Steps
- Resolve the `npm` environment issue to enable a full production build.
- Integrate `react-router-dom` for proper URL routing.
- Validated the proposed design with stakeholders.
