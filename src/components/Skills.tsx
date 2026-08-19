import { Box, Heading, Text } from "@chakra-ui/react";
import SkillCarousel from "./SkillCarousel";

const Skills = () => {
  return (
    <Box id="skills" pt={10} pb={10}>
      <Box maxW="1200px" mx="auto" px={8} textAlign="center">
        <Heading mb={2}>Skills</Heading>

        <Text color="gray.400">
          Technologies I work with and continue building experience in.
        </Text>
      </Box>

      <SkillCarousel />
    </Box>
  );
};

export default Skills;
