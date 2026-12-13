import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildDraftPayload,
  clearLocalDraft,
  hasMeaningfulDraftContent,
  LOCAL_DRAFT_KEY,
  readLocalDraft,
  saveLocalDraft,
} from '@/editor/localDraft';
import type { LightingConfig, Opening, Wall } from '@/types';

const lighting: LightingConfig = {
  sunAzimuth: 180,
  sunElevation: 45,
  timeOfDay: 12,
  intensity: 1,
};

const walls: Wall[] = [
  {
    id: 'wall-1',
    start: { x: 100, y: 100 },
    end: { x: 300, y: 100 },
    thickness: 10,
    height: 240,
    material: 'material-paint',
  },
];

const openings: Opening[] = [
  {
    id: 'door-1',
    type: 'door',
    wallId: 'wall-1',
    position: 0.5,
    width: 90,
    height: 210,
  },
];

describe('local draft recovery', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('builds a versioned local draft payload from editor state', () => {
    const draft = buildDraftPayload({
      projectId: 'project-1',
      projectName: 'Recovery Test Plan',
      description: 'A local recovery proof',
      walls,
      openings,
      lighting,
      snapEnabled: true,
    });

    expect(draft.version).toBe(1);
    expect(draft.projectId).toBe('project-1');
    expect(draft.projectName).toBe('Recovery Test Plan');
    expect(draft.manifest.walls).toHaveLength(1);
    expect(draft.manifest.openings).toHaveLength(1);
    expect(draft.manifest.snapToGrid).toBe(true);
    expect(hasMeaningfulDraftContent(draft)).toBe(true);
  });

  it('persists and reads a draft after a reload-style readback', () => {
    const draft = buildDraftPayload({
      projectName: 'Reload Recovery Plan',
      walls,
      openings,
      lighting,
      snapEnabled: false,
    });

    expect(saveLocalDraft(draft)).toBe(true);

    const recovered = readLocalDraft();
    expect(recovered).not.toBeNull();
    expect(recovered?.projectName).toBe('Reload Recovery Plan');
    expect(recovered?.manifest.walls[0]?.id).toBe('wall-1');
    expect(recovered?.manifest.openings[0]?.id).toBe('door-1');
    expect(recovered?.manifest.snapToGrid).toBe(false);
  });

  it('keeps the previous snapshot when a replacement exceeds quota', () => {
    const draft = buildDraftPayload({ projectName: 'Saved', lighting, walls, openings, snapEnabled: true });
    expect(saveLocalDraft(draft)).toBe(true);
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage full', 'QuotaExceededError');
    });
    try {
      expect(saveLocalDraft({ ...draft, projectName: 'New' })).toBe(false);
      expect(readLocalDraft()?.projectName).toBe('Saved');
    } finally {
      write.mockRestore();
    }
  });

  it('allows sample recovery when browser storage access is denied', () => {
    const storage = vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('Access denied', 'SecurityError');
    });
    try {
      expect(readLocalDraft()).toBeNull();
      expect(() => clearLocalDraft()).not.toThrow();
    } finally {
      storage.mockRestore();
    }
  });

  it('recognizes recoverable furniture, labels and materials without walls', () => {
    const draft = buildDraftPayload({
      projectName: 'Interior concept',
      walls: [],
      openings: [],
      lighting,
      snapEnabled: true,
    });
    expect(hasMeaningfulDraftContent(draft)).toBe(false);

    draft.manifest.furniture = [{
      id: 'chair-1', type: 'chair', position: { x: 25, y: 60 },
    }];
    expect(hasMeaningfulDraftContent(draft)).toBe(true);
    expect(saveLocalDraft(draft)).toBe(true);
    expect(readLocalDraft()?.manifest.furniture?.[0]?.id).toBe('chair-1');

    draft.manifest.furniture = [];
    draft.manifest.labels = [{ id: 'label-1', text: 'Kitchen', position: { x: 5, y: 10 } }];
    expect(hasMeaningfulDraftContent(draft)).toBe(true);

    draft.manifest.labels = [];
    draft.manifest.materials = [{
      id: 'material-1', name: 'Timber', type: 'wood', color: '#a5693f', roughness: 0.7,
    }];
    expect(hasMeaningfulDraftContent(draft)).toBe(true);
  });

  it('rejects incomplete saved manifests before the editor can restore them', () => {
    const draft = buildDraftPayload({
      projectName: 'Validation', walls, openings, lighting, snapEnabled: true,
    });
    const { metadata: _metadata, ...incompleteManifest } = draft.manifest;
    window.localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify({
      ...draft, manifest: incompleteManifest,
    }));
    expect(readLocalDraft()).toBeNull();

    window.localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify({
      ...draft, projectName: 42,
    }));
    expect(readLocalDraft()).toBeNull();

    window.localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify(draft));
    expect(readLocalDraft()?.projectName).toBe('Validation');
  });

  it('ignores corrupt local draft payloads instead of crashing recovery', () => {
    window.localStorage.setItem(LOCAL_DRAFT_KEY, 'invalid-json');
    expect(readLocalDraft()).toBeNull();
  });

  it('clears local draft storage after discard or successful cloud save', () => {
    const draft = buildDraftPayload({
      projectName: 'Discardable Draft',
      walls,
      openings: [],
      lighting,
      snapEnabled: true,
    });

    saveLocalDraft(draft);
    expect(readLocalDraft()).not.toBeNull();

    clearLocalDraft();
    expect(readLocalDraft()).toBeNull();
  });
});
