# Knowledge Repository

A comprehensive knowledge management system for test automation and flow visualization. This Angular application enables teams to create, manage, and visualize test flows and knowledge graphs with advanced diagramming capabilities.

## Features

### 📊 Knowledge Base Management
- **Workspace Organization**: Manage flows in My Workspace, Team Workspace, and Published sections
- **Flow Metrics**: Track total test cases, health scores, and coverage percentages
- **Search & Filter**: Quickly find flows, tests, or tags with powerful search functionality
- **Status Tracking**: Monitor flow health with critical, moderate, and healthy status indicators

### 🎨 Flow Creation & Visualization
- **Interactive Diagrams**: Create complex test flows using drag-and-drop diagramming
- **Multi-Step Process**: Guided workflow for context association, knowledge graph review, and test case generation
- **Visual Flow Builder**: Build application flows with nodes representing different steps and actions

### 🛠️ Technical Features
- **Angular 21**: Built with the latest Angular framework
- **Angular Material**: Modern UI components for consistent design
- **Server-Side Rendering**: Optimized performance with Angular SSR
- **Vitest Testing**: Fast unit testing with modern test runner
- **TypeScript**: Full type safety and modern JavaScript features

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd knowledge-repo
```

2. Install dependencies:
```bash
npm install
```

## Development

### Start Development Server

Run `npm start` or `ng serve` to start the development server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Code Scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component:

```bash
ng generate component component-name
```

For a complete list of available schematics:
```bash
ng generate --help
```

## Building

### Production Build

Run `npm run build` or `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

### Server-Side Rendering

To build and serve with SSR:
```bash
npm run build
npm run serve:ssr:knowledge-repo
```

## Testing

### Unit Tests

Run `npm test` or `ng test` to execute unit tests with Vitest.

### End-to-End Tests

Run `ng e2e` to execute end-to-end tests (requires additional e2e framework setup).

## Project Structure

```
src/
├── app/
│   ├── main-page/
│   │   ├── create/          # Flow creation with diagramming
│   │   └── list/            # Flow listing and management
│   └── shared/
│       ├── card/            # Reusable card component
│       └── header/          # Application header
├── styles.scss              # Global styles
└── main.ts                  # Application bootstrap
```

## Key Components

- **List Component**: Displays knowledge flows in a grid layout with search and filtering
- **Create Component**: Multi-step wizard for creating new test flows with diagram visualization
- **Card Component**: Reusable component for displaying flow information and metrics
- **Header Component**: Navigation and branding

## Technologies Used

- **Framework**: Angular 21
- **UI Library**: Angular Material
- **Diagramming**: ng-diagram
- **Testing**: Vitest
- **Build Tool**: Angular CLI
- **Styling**: SCSS
- **SSR**: Angular Universal

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular CLI Overview](https://angular.dev/tools/cli)
- [Angular Material](https://material.angular.io)
- [ng-diagram Documentation](https://github.com/ng-diagram/ng-diagram)
