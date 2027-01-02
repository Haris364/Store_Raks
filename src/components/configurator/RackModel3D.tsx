import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Edges, Html, Line } from '@react-three/drei';
import { COLOR_HEX_MAP, SHELF_MATERIALS } from '../../data/products';
import {
  ComponentVisibility,
  RackConfiguration,
  RackStyleVariant,
  VisualizationMode,
} from '../../types/rack';
import { createProceduralTextures } from './proceduralTextures';

interface RackModel3DProps {
  config: RackConfiguration;
  styleVariant: RackStyleVariant;
  mode: VisualizationMode;
  visibility: ComponentVisibility;
}

interface DimensionBarProps {
  start: [number, number, number];
  end: [number, number, number];
  tickDir: [number, number, number];
  label: string;
  color?: string;
}

const DimensionBar: React.FC<DimensionBarProps> = ({
  start,
  end,
  tickDir,
  label,
  color = '#E97824',
}) => {
  const tickLen = 0.055;
  const s1: [number, number, number] = [
    start[0] - tickDir[0] * tickLen,
    start[1] - tickDir[1] * tickLen,
    start[2] - tickDir[2] * tickLen,
  ];
  const s2: [number, number, number] = [
    start[0] + tickDir[0] * tickLen,
    start[1] + tickDir[1] * tickLen,
    start[2] + tickDir[2] * tickLen,
  ];
  const e1: [number, number, number] = [
    end[0] - tickDir[0] * tickLen,
    end[1] - tickDir[1] * tickLen,
    end[2] - tickDir[2] * tickLen,
  ];
  const e2: [number, number, number] = [
    end[0] + tickDir[0] * tickLen,
    end[1] + tickDir[1] * tickLen,
    end[2] + tickDir[2] * tickLen,
  ];
  const mid: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2,
  ];

  return (
    <group>
      <Line points={[start, end]} color={color} lineWidth={1.8} />
      <Line points={[s1, s2]} color={color} lineWidth={1.8} />
      <Line points={[e1, e2]} color={color} lineWidth={1.8} />
      <Html position={mid} center distanceFactor={6} zIndexRange={[10, 0]}>
        <div className="pointer-events-none select-none whitespace-nowrap rounded bg-navy/95 px-2 py-0.5 text-[11px] font-semibold text-white shadow ring-1 ring-safety/70 ltr-keep">
          {label}
        </div>
      </Html>
    </group>
  );
};

export const RackModel3D: React.FC<RackModel3DProps> = ({
  config,
  styleVariant,
  mode,
  visibility,
}) => {
  const textures = useMemo(() => createProceduralTextures(), []);
  const rootRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      root?.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          materials.forEach((mat) => mat?.dispose());
        }
      });
      textures.dispose();
    };
  }, [textures]);

  const isEngineering = mode === 'engineering';

  // Convert mm to metres (1 unit = 1000 mm)
  const H = config.heightMm / 1000;
  const W = config.widthMm / 1000;
  const D = config.depthMm / 1000;

  // Profile cross-sections in metres
  const uprightSize =
    config.uprightProfile === 'heavy-box'
      ? 0.085
      : config.uprightProfile === 'c-channel'
      ? 0.068
      : 0.048;

  const beamHeight =
    config.beamProfile === 'box-beam'
      ? 0.095
      : config.beamProfile === 'step-beam'
      ? 0.082
      : 0.056;

  const beamThick =
    config.beamProfile === 'box-beam'
      ? 0.052
      : config.beamProfile === 'step-beam'
      ? 0.046
      : 0.036;

  const basePlateSize = config.basePlate === 'heavy-anchor' ? uprightSize * 2.1 : uprightSize * 1.65;
  const basePlateHeight = config.basePlate === 'heavy-anchor' ? 0.018 : 0.012;

  const frameColorHex = COLOR_HEX_MAP[config.frameColor] || '#14449C';
  const beamColorHex = COLOR_HEX_MAP[config.beamColor] || '#E97824';
  const shelfMatMeta =
    SHELF_MATERIALS.find((m) => m.id === config.shelfMaterial) || SHELF_MATERIALS[0];

  // Adjust upright slot texture repeat proportionally to height
  useEffect(() => {
    textures.uprightSlots.repeat.set(1, Math.max(4, Math.round(H * 5)));
    textures.uprightSlots.needsUpdate = true;
  }, [H, textures]);

  // Sorted shelf elevations in metres
  const shelfYs = useMemo(() => {
    return [...config.shelfPositionsMm]
      .sort((a, b) => a - b)
      .map((mm) => Math.max(0.08, Math.min(H - 0.08, mm / 1000)));
  }, [config.shelfPositionsMm, H]);

  // Corner upright X & Z positions
  const halfW = W / 2 - uprightSize / 2;
  const halfD = D / 2 - uprightSize / 2;

  const uprightPositions: [number, number][] =
    styleVariant === 'cantilever'
      ? [
          [-halfW * 0.72, -halfD * 0.35],
          [halfW * 0.72, -halfD * 0.35],
        ]
      : [
          [-halfW, -halfD],
          [halfW, -halfD],
          [-halfW, halfD],
          [halfW, halfD],
        ];

  // Dynamic bracing bay segments on the two side frames (x = -halfW and x = +halfW)
  const bracingSegments = useMemo(() => {
    if (styleVariant === 'cantilever') return [];
    const bayHeight = 0.65;
    const count = Math.max(2, Math.floor((H - 0.25) / bayHeight));
    const actualStep = (H - 0.24) / count;
    const segs: { y0: number; y1: number; flip: boolean }[] = [];
    for (let i = 0; i < count; i++) {
      segs.push({
        y0: 0.12 + i * actualStep,
        y1: 0.12 + (i + 1) * actualStep,
        flip: i % 2 === 1,
      });
    }
    return segs;
  }, [H, styleVariant]);

  const edgeColor = isEngineering ? '#151D2B' : '#0E141E';

  // Material props for Realistic vs Engineering
  const frameMatProps = isEngineering
    ? { color: '#D8E3F0', metalness: 0.1, roughness: 0.75 }
    : {
        color: frameColorHex,
        metalness: 0.42,
        roughness: 0.34,
        map: textures.uprightSlots,
      };

  const beamMatProps = isEngineering
    ? { color: '#FDE4D0', metalness: 0.1, roughness: 0.75 }
    : { color: beamColorHex, metalness: 0.38, roughness: 0.32 };

  const steelHardwareProps = isEngineering
    ? { color: '#94A3B8', metalness: 0.1, roughness: 0.8 }
    : { color: '#94A3B8', metalness: 0.82, roughness: 0.25 };

  const shelfMatProps = useMemo(() => {
    if (isEngineering) {
      return {
        color: '#EDF2F7',
        metalness: 0.08,
        roughness: 0.85,
        transparent: true,
        opacity: 0.82,
      };
    }
    if (config.shelfMaterial === 'wire-mesh') {
      return {
        color: '#B6C2CF',
        metalness: 0.78,
        roughness: 0.28,
        alphaMap: textures.wireMeshAlpha,
        transparent: true,
        alphaTest: 0.25,
        side: THREE.DoubleSide,
      };
    }
    if (config.shelfMaterial === 'engineered-wood') {
      return {
        color: '#FFFFFF',
        map: textures.woodDiffuse,
        metalness: 0.05,
        roughness: 0.78,
      };
    }
    return {
      color: shelfMatMeta.color,
      metalness: shelfMatMeta.metalness,
      roughness: shelfMatMeta.roughness,
    };
  }, [isEngineering, config.shelfMaterial, shelfMatMeta, textures]);

  const spanWidth = Math.max(0.2, W - uprightSize * 2);
  const clearDepth = Math.max(0.15, D - uprightSize);

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* 1. BASE PLATES & ANCHOR BOLTS */}
      {visibility.basePlates &&
        uprightPositions.map(([ux, uz], idx) => (
          <group key={`base-${idx}`} position={[ux, basePlateHeight / 2, uz]}>
            <mesh castShadow receiveShadow>
              <boxGeometry
                args={[
                  basePlateSize,
                  basePlateHeight,
                  styleVariant === 'cantilever' ? D : basePlateSize,
                ]}
              />
              <meshStandardMaterial {...steelHardwareProps} />
              {isEngineering && <Edges color={edgeColor} />}
            </mesh>
            {/* Anchor bolts */}
            {(config.basePlate === 'heavy-anchor'
              ? [
                  [-basePlateSize * 0.34, -basePlateSize * 0.34],
                  [basePlateSize * 0.34, -basePlateSize * 0.34],
                  [-basePlateSize * 0.34, basePlateSize * 0.34],
                  [basePlateSize * 0.34, basePlateSize * 0.34],
                ]
              : [
                  [-basePlateSize * 0.32, 0],
                  [basePlateSize * 0.32, 0],
                ]
            ).map(([bx, bz], bIdx) => (
              <mesh key={bIdx} position={[bx, basePlateHeight * 0.85, bz]} castShadow>
                <cylinderGeometry args={[0.009, 0.009, 0.016, 6]} />
                <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
              </mesh>
            ))}
          </group>
        ))}

      {/* 2. VERTICAL STEEL UPRIGHTS */}
      {visibility.uprights &&
        uprightPositions.map(([ux, uz], idx) => (
          <group key={`upright-${idx}`} position={[ux, H / 2 + basePlateHeight, uz]}>
            {config.uprightProfile === 'slotted-angle' ? (
              // L-shaped slotted angle upright
              <group>
                <mesh castShadow receiveShadow position={[0, 0, -uprightSize * 0.32]}>
                  <boxGeometry args={[uprightSize, H, uprightSize * 0.28]} />
                  <meshStandardMaterial {...frameMatProps} />
                  {isEngineering && <Edges color={edgeColor} />}
                </mesh>
                <mesh castShadow receiveShadow position={[ux < 0 ? -uprightSize * 0.32 : uprightSize * 0.32, 0, 0]}>
                  <boxGeometry args={[uprightSize * 0.28, H, uprightSize]} />
                  <meshStandardMaterial {...frameMatProps} />
                  {isEngineering && <Edges color={edgeColor} />}
                </mesh>
              </group>
            ) : (
              // C-Channel or Heavy Box column
              <mesh castShadow receiveShadow>
                <boxGeometry args={[uprightSize, H, uprightSize * (config.uprightProfile === 'heavy-box' ? 1.1 : 0.9)]} />
                <meshStandardMaterial {...frameMatProps} />
                {isEngineering && <Edges color={edgeColor} />}
              </mesh>
            )}
            {/* Top protective end-cap */}
            <mesh position={[0, H / 2 + 0.008, 0]}>
              <boxGeometry args={[uprightSize * 1.06, 0.016, uprightSize * 1.06]} />
              <meshStandardMaterial color="#151D2B" roughness={0.6} />
            </mesh>
          </group>
        ))}

      {/* 3. SIDE BRACING (DIAGONAL Z / HEAVY X / HORIZONTAL) */}
      {visibility.bracing && styleVariant !== 'cantilever' && (
        <group>
          {[-halfW, halfW].map((sideX, sideIdx) => (
            <group key={`brace-side-${sideIdx}`}>
              {/* Top and bottom horizontal struts */}
              {[0.12, H - 0.12].map((yPos, hIdx) => (
                <mesh key={`hstrut-${hIdx}`} position={[sideX, yPos, 0]} castShadow>
                  <boxGeometry args={[0.024, 0.028, clearDepth]} />
                  <meshStandardMaterial {...steelHardwareProps} />
                  {isEngineering && <Edges color={edgeColor} />}
                </mesh>
              ))}

              {/* Bay struts */}
              {bracingSegments.map((seg, segIdx) => {
                const dy = seg.y1 - seg.y0;
                const dz = clearDepth;
                const diagLen = Math.sqrt(dy * dy + dz * dz);
                const angle = Math.atan2(dy, dz);
                const midY = (seg.y0 + seg.y1) / 2;

                if (config.bracing === 'horizontal-only') {
                  return (
                    <mesh key={`horiz-${segIdx}`} position={[sideX, seg.y1, 0]} castShadow>
                      <boxGeometry args={[0.022, 0.026, clearDepth]} />
                      <meshStandardMaterial {...steelHardwareProps} />
                      {isEngineering && <Edges color={edgeColor} />}
                    </mesh>
                  );
                }

                if (config.bracing === 'heavy-x') {
                  return (
                    <group key={`xbrace-${segIdx}`}>
                      <mesh position={[sideX, midY, 0]} rotation={[angle, 0, 0]} castShadow>
                        <boxGeometry args={[0.022, 0.024, diagLen]} />
                        <meshStandardMaterial {...steelHardwareProps} />
                        {isEngineering && <Edges color={edgeColor} />}
                      </mesh>
                      <mesh position={[sideX, midY, 0]} rotation={[-angle, 0, 0]} castShadow>
                        <boxGeometry args={[0.022, 0.024, diagLen]} />
                        <meshStandardMaterial {...steelHardwareProps} />
                        {isEngineering && <Edges color={edgeColor} />}
                      </mesh>
                    </group>
                  );
                }

                // Default: Diagonal Z-Bracing
                return (
                  <group key={`zbrace-${segIdx}`}>
                    <mesh position={[sideX, seg.y1, 0]} castShadow>
                      <boxGeometry args={[0.02, 0.022, clearDepth]} />
                      <meshStandardMaterial {...steelHardwareProps} />
                    </mesh>
                    <mesh
                      position={[sideX, midY, 0]}
                      rotation={[seg.flip ? -angle : angle, 0, 0]}
                      castShadow
                    >
                      <boxGeometry args={[0.022, 0.024, diagLen]} />
                      <meshStandardMaterial {...steelHardwareProps} />
                      {isEngineering && <Edges color={edgeColor} />}
                    </mesh>
                  </group>
                );
              })}
            </group>
          ))}
        </group>
      )}

      {/* Cantilever Rear X-Bracing between the two central columns */}
      {visibility.bracing && styleVariant === 'cantilever' && (
        <group position={[0, H / 2, -halfD * 0.35]}>
          {[1, -1].map((dir, i) => {
            const dx = halfW * 1.44;
            const dy = H * 0.72;
            const len = Math.sqrt(dx * dx + dy * dy);
            const ang = Math.atan2(dy, dx);
            return (
              <mesh key={i} rotation={[0, 0, dir * ang]} castShadow>
                <boxGeometry args={[len, 0.032, 0.028]} />
                <meshStandardMaterial {...steelHardwareProps} />
                {isEngineering && <Edges color={edgeColor} />}
              </mesh>
            );
          })}
        </group>
      )}

      {/* Supermarket / Pharmacy Back Panel */}
      {(styleVariant === 'supermarket' || styleVariant === 'pharmacy') && visibility.shelves && (
        <mesh position={[0, H / 2 + basePlateHeight, -halfD + 0.01]} castShadow receiveShadow>
          <boxGeometry args={[spanWidth + uprightSize, H - 0.08, 0.016]} />
          <meshStandardMaterial
            color={isEngineering ? '#E2E8F0' : frameColorHex}
            metalness={0.35}
            roughness={0.45}
          />
          {isEngineering && <Edges color={edgeColor} />}
        </mesh>
      )}

      {/* Staff Locker Side & Back Enclosure */}
      {styleVariant === 'locker' && visibility.shelves && (
        <group>
          <mesh position={[0, H / 2 + basePlateHeight, -halfD + 0.01]} receiveShadow>
            <boxGeometry args={[W - 0.02, H - 0.04, 0.018]} />
            <meshStandardMaterial color={isEngineering ? '#E2E8F0' : frameColorHex} metalness={0.4} roughness={0.4} />
          </mesh>
          {[-halfW, halfW].map((sx, i) => (
            <mesh key={i} position={[sx, H / 2 + basePlateHeight, 0]} receiveShadow>
              <boxGeometry args={[0.018, H - 0.04, D - 0.02]} />
              <meshStandardMaterial color={isEngineering ? '#E2E8F0' : frameColorHex} metalness={0.4} roughness={0.4} />
            </mesh>
          ))}
        </group>
      )}

      {/* 4. HORIZONTAL BEAMS, END CONNECTORS & SHELF LEVELS */}
      {shelfYs.map((y, levelIdx) => {
        const isFlow = styleVariant === 'carton-flow';
        const tiltAngle = isFlow ? 0.08 : 0;

        if (styleVariant === 'cantilever') {
          return (
            <group key={`cant-level-${levelIdx}`} position={[0, y, 0]}>
              {visibility.beams &&
                [-halfW * 0.72, halfW * 0.72].map((cx, cIdx) => (
                  <group key={cIdx} position={[cx, 0, D * 0.14]}>
                    <mesh castShadow receiveShadow rotation={[-0.03, 0, 0]}>
                      <boxGeometry args={[0.062, beamHeight * 0.85, D * 0.88]} />
                      <meshStandardMaterial {...beamMatProps} />
                      {isEngineering && <Edges color={edgeColor} />}
                    </mesh>
                    {/* End stop lip */}
                    <mesh position={[0, beamHeight * 0.65, D * 0.43]} castShadow>
                      <boxGeometry args={[0.064, 0.055, 0.022]} />
                      <meshStandardMaterial {...beamMatProps} />
                    </mesh>
                  </group>
                ))}
            </group>
          );
        }

        return (
          <group key={`level-${levelIdx}`} position={[0, y, 0]} rotation={[tiltAngle, 0, 0]}>
            {/* Front & Rear Beams */}
            {visibility.beams &&
              [-halfD, halfD].map((bz, bSide) => (
                <group key={`beam-${bSide}`} position={[0, 0, bz]}>
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[spanWidth, beamHeight, beamThick]} />
                    <meshStandardMaterial {...beamMatProps} />
                    {isEngineering && <Edges color={edgeColor} />}
                  </mesh>
                  {/* Step-beam inner ledge */}
                  {config.beamProfile === 'step-beam' && (
                    <mesh position={[0, -beamHeight * 0.18, bSide === 0 ? beamThick * 0.45 : -beamThick * 0.45]}>
                      <boxGeometry args={[spanWidth, beamHeight * 0.35, 0.018]} />
                      <meshStandardMaterial {...beamMatProps} />
                    </mesh>
                  )}
                  {/* End Connector Plates + Safety Lock Pins */}
                  {[-spanWidth / 2 - 0.008, spanWidth / 2 + 0.008].map((ex, eIdx) => (
                    <mesh key={eIdx} position={[ex, 0, 0]} castShadow>
                      <boxGeometry args={[0.018, beamHeight * 1.45, beamThick * 1.18]} />
                      <meshStandardMaterial {...steelHardwareProps} />
                    </mesh>
                  ))}
                </group>
              ))}

            {/* Shelf Panel & Under-Shelf Support Channels */}
            {visibility.shelves && (
              <group>
                <mesh position={[0, beamHeight * 0.32, 0]} castShadow receiveShadow>
                  <boxGeometry args={[spanWidth - 0.01, 0.024, clearDepth]} />
                  <meshStandardMaterial {...shelfMatProps} />
                  {isEngineering && <Edges color={edgeColor} />}
                </mesh>

                {/* Under-shelf structural support bars */}
                {[-0.3, 0, 0.3].map((ratio, rIdx) => (
                  <mesh
                    key={`rib-${rIdx}`}
                    position={[spanWidth * ratio, beamHeight * 0.05, 0]}
                    castShadow
                  >
                    <boxGeometry args={[0.028, 0.024, clearDepth - 0.02]} />
                    <meshStandardMaterial {...steelHardwareProps} />
                  </mesh>
                ))}

                {/* Supermarket front price-tag rail */}
                {styleVariant === 'supermarket' && (
                  <mesh position={[0, beamHeight * 0.36, halfD + 0.012]}>
                    <boxGeometry args={[spanWidth, 0.032, 0.008]} />
                    <meshStandardMaterial color={isEngineering ? '#94A3B8' : beamColorHex} roughness={0.3} />
                  </mesh>
                )}

                {/* Pharmacy dividers */}
                {styleVariant === 'pharmacy' && (
                  <group>
                    {[-0.33, 0, 0.33].map((ratio, dIdx) => (
                      <mesh key={dIdx} position={[spanWidth * ratio, beamHeight * 0.32 + 0.055, 0]}>
                        <boxGeometry args={[0.008, 0.09, clearDepth - 0.04]} />
                        <meshStandardMaterial color="#CBD5E1" transparent opacity={0.75} />
                      </mesh>
                    ))}
                  </group>
                )}

                {/* Bin Rack pick bins */}
                {styleVariant === 'bin-rack' && !isEngineering && (
                  <group>
                    {[-0.36, -0.12, 0.12, 0.36].map((ratio, binIdx) => (
                      <mesh
                        key={binIdx}
                        position={[spanWidth * ratio, beamHeight * 0.32 + 0.065, 0.02]}
                        castShadow
                      >
                        <boxGeometry args={[spanWidth * 0.2, 0.11, clearDepth * 0.78]} />
                        <meshStandardMaterial
                          color={binIdx % 2 === 0 ? '#14449C' : '#E97824'}
                          roughness={0.45}
                          metalness={0.1}
                        />
                      </mesh>
                    ))}
                  </group>
                )}

                {/* Locker compartment doors */}
                {styleVariant === 'locker' && levelIdx < shelfYs.length - 1 && (
                  <group>
                    {[-0.25, 0.25].map((ratio, doorIdx) => {
                      const doorH = Math.max(0.18, shelfYs[levelIdx + 1] - y - 0.03);
                      return (
                        <group
                          key={doorIdx}
                          position={[spanWidth * ratio, doorH / 2 + 0.015, halfD + 0.012]}
                        >
                          <mesh castShadow>
                            <boxGeometry args={[spanWidth * 0.46, doorH, 0.016]} />
                            <meshStandardMaterial
                              color={isEngineering ? '#CBD5E1' : beamColorHex}
                              metalness={0.35}
                              roughness={0.4}
                            />
                            {isEngineering && <Edges color={edgeColor} />}
                          </mesh>
                          {/* Door handle */}
                          <mesh position={[spanWidth * 0.17, 0, 0.014]}>
                            <boxGeometry args={[0.018, 0.06, 0.018]} />
                            <meshStandardMaterial color="#151D2B" metalness={0.8} roughness={0.2} />
                          </mesh>
                        </group>
                      );
                    })}
                  </group>
                )}

                {/* Mezzanine safety guardrail on top level */}
                {styleVariant === 'mezzanine' && levelIdx === shelfYs.length - 1 && (
                  <group position={[0, 0.45, 0]}>
                    {/* Top rail front, back, sides */}
                    <mesh position={[0, 0.42, -halfD]}>
                      <boxGeometry args={[W, 0.04, 0.04]} />
                      <meshStandardMaterial color="#E97824" metalness={0.3} roughness={0.4} />
                    </mesh>
                    <mesh position={[-halfW, 0.42, 0]}>
                      <boxGeometry args={[0.04, 0.04, D]} />
                      <meshStandardMaterial color="#E97824" metalness={0.3} roughness={0.4} />
                    </mesh>
                    <mesh position={[halfW, 0.42, 0]}>
                      <boxGeometry args={[0.04, 0.04, D]} />
                      <meshStandardMaterial color="#E97824" metalness={0.3} roughness={0.4} />
                    </mesh>
                    {/* Corner guardrail posts */}
                    {[
                      [-halfW, -halfD],
                      [halfW, -halfD],
                      [-halfW, halfD],
                      [halfW, halfD],
                    ].map(([px, pz], pIdx) => (
                      <mesh key={pIdx} position={[px, 0, pz]}>
                        <boxGeometry args={[0.045, 0.88, 0.045]} />
                        <meshStandardMaterial color="#E97824" metalness={0.3} roughness={0.4} />
                      </mesh>
                    ))}
                  </group>
                )}
              </group>
            )}
          </group>
        );
      })}

      {/* 5. ENGINEERING DIMENSION ANNOTATIONS */}
      {isEngineering && visibility.dimensions && (
        <group>
          {/* Total Height (left side, inset to stay inside narrow mobile viewports) */}
          <DimensionBar
            start={[-W / 2 - 0.16, 0, halfD]}
            end={[-W / 2 - 0.16, H, halfD]}
            tickDir={[1, 0, 0]}
            label={`H: ${config.heightMm} mm`}
            color="#E97824"
          />

          {/* Total Width (front bottom) */}
          <DimensionBar
            start={[-W / 2, 0.02, D / 2 + 0.22]}
            end={[W / 2, 0.02, D / 2 + 0.22]}
            tickDir={[0, 0, 1]}
            label={`W: ${config.widthMm} mm`}
            color="#151D2B"
          />

          {/* Total Depth (right side top — cleanly separated above top shelf tag) */}
          <DimensionBar
            start={[W / 2 + 0.22, H + 0.36, -D / 2]}
            end={[W / 2 + 0.22, H + 0.36, D / 2]}
            tickDir={[1, 0, 0]}
            label={`D: ${config.depthMm} mm`}
            color="#14449C"
          />

          {/* Shelf level elevation tags */}
          {shelfYs.map((y, idx) => (
            <Html
              key={`lvl-tag-${idx}`}
              position={[W / 2 + 0.14, y, halfD]}
              center
              distanceFactor={6.5}
              zIndexRange={[8, 0]}
            >
              <div className="pointer-events-none select-none whitespace-nowrap rounded bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-navy shadow-sm ring-1 ring-steel-300 ltr-keep">
                L{idx + 1}: {Math.round(y * 1000)} mm
              </div>
            </Html>
          ))}
        </group>
      )}
    </group>
  );
};
