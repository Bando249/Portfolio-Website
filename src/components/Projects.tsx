import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <Box id="projects" maxW="1500px" mx="auto" px={8} py={28}>
      <VStack gap={4} textAlign="center" mb={16}>
        <Heading fontSize={{ base: "4xl", md: "5xl" }}>
          Featured Projects
        </Heading>

        <Text fontSize="xl" color="gray.400">
          A few things I've built and worked on.
        </Text>
      </VStack>

      <VStack gap={12} align="stretch">
        <ProjectCard
          title="Remote Repository"
          description="A multithreaded C++ client-server application for secure file storage and transfer, using TCP/UDP networking, SQLite authentication, and persistent activity logging."
          technologies={["C++", "TCP/UDP", "Multithreading", "SQLite", "CMake"]}
          github="https://github.com/Bando249/Server-Client_Project"
        />

        <ProjectCard
          title="SteamSync"
          description="A work-in-progress Steam web application for comparing game libraries with friends, discovering shared games, and exploring playtime-based recommendations. Currently building the core interface and functionality, with Steam API integration and account-linked user data planned."
          technologies={[
            "React",
            "TypeScript",
            "Chakra UI",
            "Node.js",
            "Express",
            "PostgreSQL",
            "Steam Web API",
          ]}
          github="https://github.com/Bando249/SteamSync"
        />

        <ProjectCard
          title="Pizza Ordering Website"
          description="A full-stack restaurant ordering website developed as part of an Agile Scrum team, featuring user authentication, menu browsing, order tracking, and administrative functionality."
          technologies={[
            "JavaScript",
            "Node.js",
            "Express",
            "MongoDB",
            "Bootstrap",
          ]}
          github="https://github.com/OneSaltyPringle/firestone-pizza"
        />

        <ProjectCard
          title="Titanic Survivability Predictor"
          description="A machine learning project using logistic regression to classify passenger survivability and K-Means clustering to explore passenger groupings, with PCA used for 2D visualization."
          technologies={[
            "Python",
            "Pandas",
            "scikit-learn",
            "Logistic Regression",
            "K-Means",
            "PCA",
          ]}
        />

        <ProjectCard
          title="Credit Card Fraud Detection"
          description="A machine learning classification project comparing Random Forest, Logistic Regression, and Gradient Boosting models to detect fraudulent transactions, with preprocessing pipelines, ROC-AUC evaluation, cross-validation, and feature importance analysis."
          technologies={[
            "Python",
            "Pandas",
            "scikit-learn",
            "Random Forest",
            "Logistic Regression",
            "Gradient Boosting",
          ]}
        />
      </VStack>
    </Box>
  );
};

export default Projects;
