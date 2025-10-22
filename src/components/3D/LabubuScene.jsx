// src/components/3D/LabubuScene.jsx
import React, { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

/* ParticleBurst: unchanged - remains inside Canvas */
function ParticleBurst({ sourceScene, trigger, onDone }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    if (!sourceScene) return null;
    const posArr = [];
    const normalArr = [];
    sourceScene.traverse((child) => {
      if (child.isMesh && child.geometry) {
        const pos = child.geometry.attributes.position;
        const nrm = child.geometry.attributes.normal;
        for (let i = 0; i < pos.count; i++) {
          posArr.push(pos.getX(i), pos.getY(i), pos.getZ(i));
          if (nrm) normalArr.push(nrm.getX(i), nrm.getY(i), nrm.getZ(i));
          else normalArr.push(0, 1, 0);
        }
      }
    });
    return {
      pos: new Float32Array(posArr),
      nrm: new Float32Array(normalArr),
      count: posArr.length / 3,
    };
  }, [sourceScene]);

  const vel = useMemo(() => {
    if (!positions) return null;
    const v = new Float32Array(positions.pos.length);
    for (let i = 0; i < positions.pos.length; i += 3) {
      const nx = positions.nrm[i],
        ny = positions.nrm[i + 1],
        nz = positions.nrm[i + 2];
      const rand = new THREE.Vector3(
        (Math.random() - 0.5) * 1.6,
        (Math.random() - 0.2) * 2.0,
        (Math.random() - 0.5) * 1.6
      );
      rand.add(new THREE.Vector3(nx, ny, nz).multiplyScalar(1.2));
      rand.normalize().multiplyScalar(0.8 + Math.random() * 1.4);
      v[i] = rand.x;
      v[i + 1] = rand.y;
      v[i + 2] = rand.z;
    }
    return v;
  }, [positions]);

  const [startT, setStartT] = useState(null);

  useEffect(() => {
    if (!positions || !pointsRef.current) return;
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions.pos.slice(), 3));
    geom.userData = { orig: positions.pos.slice() };
    pointsRef.current.geometry = geom;
    pointsRef.current.visible = false;
  }, [positions]);

  useEffect(() => {
    if (trigger && pointsRef.current) {
      pointsRef.current.visible = true;
      setStartT(performance.now());
    }
  }, [trigger]);

  useFrame(() => {
    if (!pointsRef.current || !startT) return;
    const geom = pointsRef.current.geometry;
    const posAttr = geom.attributes.position;
    const t = (performance.now() - startT) / 1000;
    for (let i = 0; i < posAttr.count; i++) {
      const ix = i * 3;
      posAttr.array[ix] =
        geom.userData.orig[ix] + vel[ix] * (t * Math.exp(-t * 0.9));
      posAttr.array[ix + 1] =
        geom.userData.orig[ix + 1] +
        vel[ix + 1] * (t * Math.exp(-t * 0.9)) -
        t * t * 0.25;
      posAttr.array[ix + 2] =
        geom.userData.orig[ix + 2] + vel[ix + 2] * (t * Math.exp(-t * 0.9));
    }
    posAttr.needsUpdate = true;
    if (t > 1.5) {
      pointsRef.current.visible = false;
      setStartT(null);
      if (onDone) onDone();
    }
  });

  if (!positions) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.03}
        sizeAttenuation={true}
        color={"#ffd166"}
        transparent
        opacity={0.95}
      />
    </points>
  );
}

/* SceneContent: runs inside Canvas. Centers model & positions camera to fit it. */
function SceneContent({ modelUrl, prefersReducedMotion, onAwaken }) {
  const gltf = useGLTF(modelUrl);
  const groupRef = useRef();
  const controlsRef = useRef();
  const { camera, gl } = useThree();
  const [burst, setBurst] = useState(false);
  const [modelVisible, setModelVisible] = useState(true);

  // Fit the camera to the model bounding box and center the model at origin
  useEffect(() => {
    if (!gltf || !gltf.scene) return;

    // compute bounding box of the whole model
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    // move model so it's centered at origin by applying an offset
    // We'll wrap the gltf.scene in a group and offset it by -center
    if (groupRef.current) {
      groupRef.current.position.set(-center.x, -center.y, -center.z);
    }

    // compute an appropriate camera distance based on FOV so model fits in view
    const maxDim = Math.max(size.x, size.y, size.z);
    const fov = camera.fov * (Math.PI / 180);
    // distance formula: distance = maxDim / (2 * tan(fov/2)) * factor
    const distance = (maxDim / (2 * Math.tan(fov / 2))) * 1.25;

    // set camera position — place it along z relative to center
    // we offset slightly upward so tall heads are visible
    camera.position.set(center.x, center.y + size.y * 0.25, center.z + distance + 0.3);

    // reduce near clipping plane so close parts won't be cut off
    camera.near = Math.max(0.01, distance * 0.001);
    camera.far = Math.max(1000, distance * 10);
    camera.updateProjectionMatrix();

    // set OrbitControls target to the model center so orbiting is centered correctly
    if (controlsRef.current) {
      controlsRef.current.target.set(center.x, center.y, center.z);
      controlsRef.current.update();
    }

    // optional: scale model down if it's gigantic
    const recommendedScale = Math.min(1.0, 1.0 / maxDim);
    if (groupRef.current) {
      groupRef.current.scale.set(1, 1, 1); // tweak if necessary
    }
  }, [gltf, camera]);

  // idle bounce (applied to the wrapper group so model stays centered)
  useFrame(({ clock }) => {
    if (!groupRef.current || burst || prefersReducedMotion) return;
    groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.6) * 0.05;
    groupRef.current.position.y = -0.02 + Math.abs(Math.sin(clock.elapsedTime * 1.2)) * 0.03;
    // note: we keep a small negative base to make model sit visually on 'floor'
  });

  const handleClick = () => {
    if (prefersReducedMotion) {
      setModelVisible(false);
      onAwaken();
      return;
    }
    setBurst(true);
    onAwaken();
    setTimeout(() => setModelVisible(false), 260);
  };

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight intensity={0.6} position={[5, 5, 5]} />
      <pointLight intensity={0.9} position={[-2, 2, 2]} color={"#a9f"} />

      {/* wrapper group that gets centered & animated */}
      <group ref={groupRef} onClick={handleClick} pointerEvents="all">
        {modelVisible && <primitive object={gltf.scene.clone()} />}
      </group>

      {/* particle burst that reads from gltf.scene */}
      <ParticleBurst sourceScene={gltf.scene} trigger={burst} onDone={() => setBurst(false)} />

      {/* OrbitControls with ref so we can set target programmatically */}
      <OrbitControls ref={controlsRef} enableZoom={true} enablePan={false} enableRotate={true} />
    </>
  );
}

/* Outer wrapper: renders Canvas and the SceneContent inside it. */
export default function LabubuScene({
  modelUrl = "/optional-3d/labubu.glb",
  onAwaken = () => {},
  prefersReducedMotion = false,
}) {
  return (
    <div className="labubu-scene" style={{ width: "100%", height: "70vh", maxHeight: 820 }}>
      <Canvas camera={{ position: [0, 0.7, 2.4], fov: 40 }}>
        <SceneContent modelUrl={modelUrl} prefersReducedMotion={prefersReducedMotion} onAwaken={onAwaken} />
      </Canvas>
    </div>
  );
}
