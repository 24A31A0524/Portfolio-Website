const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const projects = [
  {
    id: 1,
    title: "India Democracy Project",
    description: "A full-stack web project showcasing India's democratic system",
    github: "https://github.com/24A31A0524/India-Democracy-Project"
  },
  {
    id: 2,
    title: "Job Application Tracker",
    description: "A web app to track job applications efficiently",
    github: "https://github.com/24A31A0524/Job-Application-Tracker"
  },
  {
    id: 3,
    title: "AI Study Planner",
    description: "AI-powered study planning UI",
    github: "https://github.com/24A31A0524/AI-Powered-Study-Planner-UI"
  }
];

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.get("/projects", (req, res) => {
  res.json(projects);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});