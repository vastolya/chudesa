"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { AsciiEffect } from "three/examples/jsm/effects/AsciiEffect.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface AsciiModelProps {
  modelPath: string;
  width?: string | number;
  height?: string | number;
  autoRotate?: boolean;
  rotationSpeed?: number;
  scale?: number;
  enableControls?: boolean;
  className?: string;
}

export default function AsciiModel({
  modelPath,
  width = "100%",
  height = "400px",
  autoRotate = true,
  rotationSpeed = 0.005,
  scale = 1,
  enableControls = false,
  className = "",
}: AsciiModelProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let animationId: number;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let renderer: THREE.WebGLRenderer;
    let effect: AsciiEffect;
    let model: THREE.Group;
    let controls: OrbitControls;

    const init = () => {
      const container = containerRef.current;
      if (!container) return;

      // Создание сцены
      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x000000);

      // Создание камеры
      const containerWidth = container.clientWidth || 400;
      const containerHeight = container.clientHeight || 400;

      camera = new THREE.PerspectiveCamera(
        10,
        containerWidth / containerHeight,
        1,
        1000,
      );
      camera.position.set(0, 1.5, 3);
      camera.lookAt(0, 0, 0);

      // Создание рендерера
      renderer = new THREE.WebGLRenderer();
      renderer.setSize(containerWidth, containerHeight);

      // Создание AsciiEffect
      effect = new AsciiEffect(renderer, " .:-@=+*#%", {
        invert: true,
        scale: 1,
        resolution: 0.3,
      });
      effect.setSize(containerWidth, containerHeight);
      effect.domElement.style.color = "white";
      effect.domElement.style.backgroundColor = "black";

      container.appendChild(effect.domElement);

      // Создание OrbitControls
      if (enableControls) {
        controls = new OrbitControls(camera, container);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.enableZoom = false;
      }

      // Освещение
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
      directionalLight.position.set(5, 10, 7.5);
      scene.add(directionalLight);

      // Загрузка 3D модели
      const loader = new GLTFLoader();
      loader.load(
        modelPath,
        (gltf) => {
          const loadedModel = gltf.scene;

          // Применяем масштаб
          loadedModel.scale.set(scale, scale, scale);
          loadedModel.updateMatrixWorld(true);

          // Вычисляем границы модели
          const box = new THREE.Box3().setFromObject(loadedModel);
          const center = box.getCenter(new THREE.Vector3());

          // Смещаем модель так, чтобы её центр был в точке (0,0,0)
          loadedModel.position.set(-center.x, -center.y, -center.z);

          // Создаем группу-обертку с якорной точкой в центре модели
          model = new THREE.Group();
          model.add(loadedModel);

          scene.add(model);
        },
        undefined,
        (error) => {
          console.error("Ошибка загрузки модели:", error);
        },
      );

      // Обработка изменения размера окна
      const handleResize = () => {
        if (!container) return;
        const newWidth = container.clientWidth || 400;
        const newHeight = container.clientHeight || 400;

        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
        effect.setSize(newWidth, newHeight);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    };

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Обновление controls
      if (controls) {
        controls.update();
      }

      // Вращение модели
      if (model && autoRotate) {
        model.rotation.y += rotationSpeed;
      }

      effect.render(scene, camera);
    };

    const cleanup = init();
    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      if (controls) {
        controls.dispose();
      }
      if (effect && effect.domElement && containerRef.current) {
        containerRef.current.removeChild(effect.domElement);
      }
      if (cleanup) cleanup();
    };
  }, [modelPath, autoRotate, rotationSpeed, scale, enableControls]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
        overflow: "hidden",
        position: "relative",
      }}
    />
  );
}
