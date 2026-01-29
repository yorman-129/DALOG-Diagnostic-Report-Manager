## Getting Started

1. First, run the development server:
```bash
npm run dev
```
2. Open (http://localhost:3000) with your browser to see the result.

3. Brief explanation of architectural decisions and patterns used

- Feature-based / component-based structure: Components are grouped by responsibility (reports, upload, ui), which improves navigation, maintainability, and reusability.

- TypeScript and strong typing (types/report.ts): Clear data contracts (e.g., Report) help prevent runtime errors and improve developer confidence through compile-time checks.

- CSS Modules: Styles are scoped per component, preventing CSS leakage and making refactoring safer and more predictable.

- Custom hooks (useMockUpload): Encapsulate side effects and business logic (upload simulation), cleanly separating UI concerns from application logic.

- Zustand (useUploadStore): A lightweight global state solution used to share upload progress and status without prop drilling or heavy Context API usage.

- Presentational vs container components: ReportList and ReportRow are presentational components, while UploadPanel orchestrates the upload flow (dependency injection by passing the upload handler to DropZone).

- Unidirectional data flow: Data flows upward through props and callbacks (onNewReport), ensuring predictable and easy-to-debug state changes.

- Explicit state management (idle / loading / success / error): Provides deterministic UI behavior and improves accessibility through clear user feedback (aria-live regions and status messages).

- Mocking and side-effect isolation: useMockUpload enables development and testing without a real backend, ensuring clean separation between effects and UI.

4. For files larger than 1GB, the system should transition to a chunked, resumable upload architecture with direct uploads to distributed storage, asynchronous processing, and advanced UX feedback.