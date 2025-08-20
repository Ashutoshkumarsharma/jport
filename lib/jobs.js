export const jobs = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "TechNova",
    location: "Delhi",
    description:
      "We are looking for a skilled Frontend Developer with experience in React, Next.js, and Tailwind CSS. You will build accessible, performant UI components and collaborate closely with backend teams.",
  },
  {
    id: "2",
    title: "Backend Developer",
    company: "CloudCraft",
    location: "Bangalore",
    description:
      "Seeking a Backend Developer proficient in Node.js and databases. Experience with REST APIs, authentication, and scalable architectures is a plus.",
  },
  {
    id: "3",
    title: "Full Stack Developer",
    company: "InnovateX",
    location: "Mumbai",
    description:
      "Join our team as a Full Stack Developer working across the stack with Next.js, Node.js, and modern tooling. You will ship features end-to-end.",
  },
  {
    id: "4",
    title: "React Developer",
    company: "PixelWorks",
    location: "Remote",
    description:
      "We need a React Developer comfortable with hooks, state management, and UI performance. Remote-friendly role with flexible hours.",
  },
  {
    id: "5",
    title: "Mobile Developer",
    company: "AppHive",
    location: "Delhi",
    description:
      "Hiring a Mobile Developer with React Native experience to build cross-platform mobile applications with a focus on UX and performance.",
  },
];

export function filterJobs(filters) {
  const titleFilter = (filters?.title || "").toString().trim().toLowerCase();
  const locationFilter = (filters?.location || "").toString().trim();

  return jobs.filter((job) => {
    const matchesTitle = titleFilter
      ? job.title.toLowerCase().includes(titleFilter)
      : true;
    const matchesLocation = locationFilter
      ? job.location === locationFilter
      : true;
    return matchesTitle && matchesLocation;
  });
}

export function getJobById(id) {
  return jobs.find((job) => job.id === id);
} 