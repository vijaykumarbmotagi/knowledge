import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatStepper } from '@angular/material/stepper';
import { NgDiagramComponent, initializeModel, provideNgDiagram } from 'ng-diagram';

@Component({
  selector: 'app-create',
  standalone: false,
  templateUrl: './create.html',
  styleUrls: ['./create.scss'],
  providers: [provideNgDiagram()],
})
export class Create {
  @ViewChild('stepper') stepper?: MatStepper;

  steps = [
    { label: 'Associate Context', description: 'Set up context' },
    { label: 'Review Baseline KG', description: 'Review baseline' },
    { label: 'Review Enriched KG', description: 'Review enriched' },
    { label: 'Generate Test Cases', description: 'Generate tests' },
    { label: 'Review Test Cases', description: 'Review tests' },
  ];

  diagramModel = initializeModel({
    nodes: [
      { id: 'n1', position: { x: 50, y: 250 }, data: { label: 'Access Application Interface' } },

      { id: 'n2', position: { x: 250, y: 250 }, data: { label: 'Select application entry point' } },

      { id: 'n3', position: { x: 450, y: 120 }, data: { label: 'Search and Filter Applications' } },
      { id: 'n4', position: { x: 450, y: 380 }, data: { label: 'Access Existing Application' } },

      // first layer
      { id: 'n5', position: { x: 650, y: 40 }, data: { label: 'Initiate New Application' } },
      { id: 'n6', position: { x: 650, y: 160 }, data: { label: 'Initiate New Application' } },
      { id: 'n7', position: { x: 650, y: 280 }, data: { label: 'Initiate New Application' } },
      { id: 'n8', position: { x: 650, y: 420 }, data: { label: 'Initiate New Application' } },

      // second layer
      { id: 'n9', position: { x: 900, y: 40 }, data: { label: 'Step' } },
      { id: 'n10', position: { x: 900, y: 160 }, data: { label: 'Step' } },
      { id: 'n11', position: { x: 900, y: 280 }, data: { label: 'Step' } },
      { id: 'n12', position: { x: 900, y: 420 }, data: { label: 'Step' } },

      // third layer merge
      { id: 'n13', position: { x: 1150, y: 120 }, data: { label: 'Step' } },
      { id: 'n14', position: { x: 1150, y: 320 }, data: { label: 'Step' } },

      // final steps
      { id: 'n15', position: { x: 1350, y: 220 }, data: { label: 'Initiate New Application' } },
      { id: 'n16', position: { x: 1550, y: 220 }, data: { label: 'Validate New Application (Completed)' } },
    ],

    edges: [
      { id: 'e1', source: 'n1', sourcePort: 'port-right', target: 'n2', targetPort: 'port-left', data: {} },

      { id: 'e2', source: 'n2', sourcePort: 'port-right', target: 'n3', targetPort: 'port-left', data: {} },
      { id: 'e3', source: 'n2', sourcePort: 'port-bottom', target: 'n4', targetPort: 'port-top', data: {} },

      { id: 'e4', source: 'n3', sourcePort: 'port-right', target: 'n5', targetPort: 'port-left', data: {} },
      { id: 'e5', source: 'n3', sourcePort: 'port-right', target: 'n6', targetPort: 'port-left', data: {} },

      { id: 'e6', source: 'n4', sourcePort: 'port-right', target: 'n7', targetPort: 'port-left', data: {} },
      { id: 'e7', source: 'n4', sourcePort: 'port-right', target: 'n8', targetPort: 'port-left', data: {} },

      { id: 'e8', source: 'n5', sourcePort: 'port-right', target: 'n9', targetPort: 'port-left', data: {} },
      { id: 'e9', source: 'n6', sourcePort: 'port-right', target: 'n10', targetPort: 'port-left', data: {} },
      { id: 'e10', source: 'n7', sourcePort: 'port-right', target: 'n11', targetPort: 'port-left', data: {} },
      { id: 'e11', source: 'n8', sourcePort: 'port-right', target: 'n12', targetPort: 'port-left', data: {} },

      { id: 'e12', source: 'n9', sourcePort: 'port-right', target: 'n13', targetPort: 'port-left', data: {} },
      { id: 'e13', source: 'n10', sourcePort: 'port-right', target: 'n13', targetPort: 'port-left', data: {} },

      { id: 'e14', source: 'n11', sourcePort: 'port-right', target: 'n14', targetPort: 'port-left', data: {} },
      { id: 'e15', source: 'n12', sourcePort: 'port-right', target: 'n14', targetPort: 'port-left', data: {} },

      { id: 'e16', source: 'n13', sourcePort: 'port-right', target: 'n15', targetPort: 'port-left', data: {} },
      { id: 'e17', source: 'n14', sourcePort: 'port-right', target: 'n15', targetPort: 'port-left', data: {} },

      { id: 'e18', source: 'n15', sourcePort: 'port-right', target: 'n16', targetPort: 'port-left', data: {} },
    ],
  });

  constructor(private router: Router) {}

  onNodeClick(node: any) {
    const nodeId = node.id || node.node?.id;
    this.highlightChildren(nodeId);
  }

  highlightChildren(parentId: string) {
  const visited = new Set<string>();
  const result = new Set<string>();

  const traverse = (nodeId: string) => {
    this.diagramModel.getEdges().forEach((edge: any) => {
        if (edge.source === nodeId && !visited.has(edge.target)) {
          visited.add(edge.target);
          result.add(edge.target);
          traverse(edge.target);
        }
      });
    };

    traverse(parentId);

    this.applyHighlight(parentId, result);
  }

  applyHighlight(parentId: string, children: Set<string>) {
  // Update all nodes at once using a mapping function
  this.diagramModel.updateNodes((nodes) => 
    nodes.map(node => ({
      ...node,
      data: {
        ...node.data,
        highlighted: children.has(node.id) || node.id === parentId
      }
    }))
  );

  // Update all edges at once using a mapping function
  this.diagramModel.updateEdges((edges) => 
    edges.map(edge => ({
      ...edge,
      data: {
        ...edge.data,
        highlighted: children.has(edge.target) && 
                    (edge.source === parentId || children.has(edge.source))
      }
    }))
  );
}




  get currentStep() {
    return (this.stepper?.selectedIndex ?? 0) + 1;
  }

  get isLastStep() {
    return this.stepper?.selectedIndex === this.steps.length - 1;
  }

  goToList() {
    this.router.navigate(['/list']);
  }

  nextStep() {
    if (!this.isLastStep) {
      this.stepper?.next();
    }
  }

}

