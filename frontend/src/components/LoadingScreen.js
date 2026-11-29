"use client";

import { useState, useEffect } from "react";
import "./LoadingScreen.css";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Show the luxury loader on initial page load / reload
    const timer = setTimeout(() => {
      setFadeOut(true);
      const hideTimer = setTimeout(() => {
        setShow(false);
      }, 450); // allow smooth fade-out animation to complete
      return () => clearTimeout(hideTimer);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div
      className={`loading-screen ${fadeOut ? "fade-out" : ""}`}
      id="nutshub-loading-screen"
      aria-hidden={fadeOut}
    >
      <div className="loader-glow" />
      <div className="loader-logo-wrap">
        <img
          src="/images/nutshub.jpg"
          alt="NutsHub Official Logo"
          className="loader-logo-img"
        />
        <h1 className="loader-brand">
          Nuts<span>Hub</span>
        </h1>
      </div>
      <p className="loader-tagline">Royal Botanical Atelier • Bangalore</p>
      <div className="loader-progress">
        <div className="loader-progress-bar" />
      </div>
    </div>
  );
}
