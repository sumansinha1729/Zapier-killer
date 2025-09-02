// apps/web/src/builder/types.js
export const StepKinds = [
  { kind: 'trigger', label: 'Trigger' },
  { kind: 'filter',  label: 'Filter'  },
  { kind: 'branch',  label: 'Branch'  },
  { kind: 'delay',   label: 'Delay'   },
  { kind: 'action',  label: 'Action'  },
  { kind: 'code',    label: 'Code'    }
];

export function newStep(kind) {
  return {
    id: crypto.randomUUID(),
    kind,
    name: kind === 'trigger' ? 'When something happens' : `${kind[0].toUpperCase()}${kind.slice(1)} step`,
    config: {},
  };
}
