import * as THREE from 'three';

export interface ProceduralTextureSet {
  wireMeshAlpha: THREE.CanvasTexture;
  woodDiffuse: THREE.CanvasTexture;
  uprightSlots: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates lightweight procedural canvas textures for industrial materials
 * so the 3D scene works offline with zero external texture CDN dependencies.
 */
export function createProceduralTextures(): ProceduralTextureSet {
  // 1. Wire mesh alpha texture
  const meshCanvas = document.createElement('canvas');
  meshCanvas.width = 128;
  meshCanvas.height = 128;
  const mctx = meshCanvas.getContext('2d');
  if (mctx) {
    mctx.fillStyle = '#000000';
    mctx.fillRect(0, 0, 128, 128);
    mctx.strokeStyle = '#ffffff';
    mctx.lineWidth = 5;
    for (let i = 0; i <= 128; i += 16) {
      mctx.beginPath();
      mctx.moveTo(i, 0);
      mctx.lineTo(i, 128);
      mctx.stroke();
      mctx.beginPath();
      mctx.moveTo(0, i);
      mctx.lineTo(128, i);
      mctx.stroke();
    }
  }
  const wireMeshAlpha = new THREE.CanvasTexture(meshCanvas);
  wireMeshAlpha.wrapS = THREE.RepeatWrapping;
  wireMeshAlpha.wrapT = THREE.RepeatWrapping;
  wireMeshAlpha.repeat.set(8, 4);

  // 2. Engineered wood / MDF subtle grain texture
  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = 256;
  woodCanvas.height = 256;
  const wctx = woodCanvas.getContext('2d');
  if (wctx) {
    wctx.fillStyle = '#C99B6B';
    wctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 3) {
      const shade = 188 + Math.round(Math.sin(y * 0.14) * 14 + (y % 7) * 2);
      wctx.fillStyle = `rgba(${shade}, ${Math.round(shade * 0.72)}, ${Math.round(shade * 0.45)}, 0.35)`;
      wctx.fillRect(0, y, 256, 2);
    }
  }
  const woodDiffuse = new THREE.CanvasTexture(woodCanvas);
  woodDiffuse.wrapS = THREE.RepeatWrapping;
  woodDiffuse.wrapT = THREE.RepeatWrapping;
  woodDiffuse.colorSpace = THREE.SRGBColorSpace;

  // 3. Teardrop / slotted upright perforation pattern
  const slotCanvas = document.createElement('canvas');
  slotCanvas.width = 64;
  slotCanvas.height = 256;
  const sctx = slotCanvas.getContext('2d');
  if (sctx) {
    sctx.fillStyle = '#ffffff';
    sctx.fillRect(0, 0, 64, 256);
    sctx.fillStyle = '#222831';
    for (let y = 12; y < 256; y += 24) {
      // Twin teardrop / elongated slots
      sctx.fillRect(16, y, 8, 12);
      sctx.fillRect(40, y, 8, 12);
    }
  }
  const uprightSlots = new THREE.CanvasTexture(slotCanvas);
  uprightSlots.wrapS = THREE.RepeatWrapping;
  uprightSlots.wrapT = THREE.RepeatWrapping;
  uprightSlots.repeat.set(1, 10);

  return {
    wireMeshAlpha,
    woodDiffuse,
    uprightSlots,
    dispose: () => {
      wireMeshAlpha.dispose();
      woodDiffuse.dispose();
      uprightSlots.dispose();
    },
  };
}
