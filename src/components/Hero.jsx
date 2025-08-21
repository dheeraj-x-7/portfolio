import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Github, Linkedin } from "lucide-react";

function MovingStars() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      // base slow drift
      groupRef.current.rotation.y += delta * 0.02;

      // parallax effect with cursor
      const x = state.mouse.x * 0.3; // horizontal move
      const y = state.mouse.y * 0.3; // vertical tilt
      groupRef.current.rotation.y += x * delta;
      groupRef.current.rotation.x = y * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Stars
        radius={100}
        depth={60}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={0}
      />
    </group>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-auto flex items-center justify-center text-center overflow-hidden "
    >
      {/* 3D Starfield Background */}
      <Canvas
        className="absolute inset-0 z-0"
        camera={{ position: [0, 0, 6], fov: 75 }}
      >
        <MovingStars />
      </Canvas>

      {/* Overlay for slight blur and contrast */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.5)_100%)]" />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-3xl px-6 bg-transparent">
        <img
          src="/photos/my1.jpg"
          alt="Dheeraj Kumar"
          className="w-28 h-28 md:w-40 md:h-40 rounded-full mx-auto border-4 border-blue-400 shadow-lg object-cover"
        />
        <h1 className="mt-6 text-3xl md:text-5xl font-extrabold tracking-tight text-white">
          Hi, I’m <span className="text-blue-400">Dheeraj Kumar</span>
        </h1>
        <p className="mt-3 text-base md:text-xl text-gray-200">
          BCA Student • Web Developer • Java Enthusiast
        </p>

        <div className="mt-6 flex justify-center gap-4 flex-wrap">
          <a
            href="https://github.com/dheeraj-x-7"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gray-800/70 hover:bg-blue-500 px-5 py-2 rounded-xl transition-colors duration-300 shadow-md"
          >
            <Github size={18} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/dheeraj-jangir-64a7a1309"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gray-800/70 hover:bg-blue-500 px-5 py-2 rounded-xl transition-colors duration-300 shadow-md"
          >
            <Linkedin size={18} /> LinkedIn
          </a>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-blue-400 text-sm">
          <a href="#about">↓ Scroll Down</a>
        </div>
      </div>
    </section>
  );
}
