import { Box, HStack, Text } from "@chakra-ui/react";
import "./SkillCarousel.css";
import {
  SiCplusplus,
  SiPython,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiGit,
  SiLinux,
  SiSqlite,
  SiNodedotjs,
} from "react-icons/si";

const skills = [
  { name: "C++", icon: SiCplusplus },
  { name: "Python", icon: SiPython },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Git", icon: SiGit },
  { name: "Linux", icon: SiLinux },
  { name: "SQLite", icon: SiSqlite },
  { name: "Node.js", icon: SiNodedotjs },
];

const SkillCarousel = () => {
  return (
    <Box overflow="hidden" py={10} width="100%">
      <HStack className="skill-track" gap={16}>
        {[...skills, ...skills].map((skill, index) => {
          const Icon = skill.icon;

          return (
            <HStack
              key={`${skill.name}-${index}`}
              gap={3}
              color="gray.500"
              flexShrink={0}
              transition="color 0.2s"
              _hover={{ color: "white" }}
            >
              <Icon size={32} />
              <Text fontSize="lg">{skill.name}</Text>
            </HStack>
          );
        })}
      </HStack>
    </Box>
  );
};

export default SkillCarousel;
