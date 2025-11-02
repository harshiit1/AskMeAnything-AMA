"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const Home = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const delay = async () => {
      await sleep(2000);
      setLoading(false);
    };
    delay();
  }, []);
  return (
    <div
      className="card"
      style={{ width: "50%", height: "40%", borderRadius: "1.3rem" }}
    >
      <div className="card-container">
        <h1 className="title">Hi there, let's connect!</h1>
        <p className="title-subtitle">
          I'd love to hear from you — let's collaborate and create something
          amazing.
        </p>
      </div>
      <div className="buttons">
        <button
          onClick={() => router.push("/about")}
          className="animated-button"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="arr-2"
            viewBox="0 0 24 24"
          >
            <defs>
              <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3f5efb" />
                <stop offset="100%" stopColor="#fc466b" />
              </linearGradient>
            </defs>
            <path
              fill="url(#grad2)"
              d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"
            ></path>
          </svg>
          <span className="text">CONTINUE</span>
          <span className="circle"></span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="arr-1"
            viewBox="0 0 24 24"
          >
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3f5efb" />
                <stop offset="100%" stopColor="#fc466b" />
              </linearGradient>
            </defs>
            <path
              fill="url(#grad1)"
              d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Home;
