// Technical skills shown on the About page.
// To add a skill: add its name to a category here, then (optionally)
// map an icon for it in app/about/about-client.tsx (skillIcons).
// Skills without an icon render as a plain chip — that's fine.

export const skills: Record<string, string[]> = {
  Languages: ["Python", "TypeScript", "Rust", "Swift", "C++", "SQL"],
  "ML / AI": ["PyTorch", "OpenCV", "YOLO", "ONNX", "TensorRT", "ROS", "scikit-learn", "RAG"],
  Frontend: ["React", "Next.js"],
  "Backend & Infra": ["FastAPI", "PostgreSQL", "MongoDB", "Redis", "Firebase", "Docker", "GCP"],
  "DevOps & Testing": ["Git", "GitHub Actions", "pytest", "SwiftPM"],
  "Daily Tools": ["Claude", "ChatGPT", "GitHub Copilot", "Gemini"],
};
