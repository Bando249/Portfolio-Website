import { Box, Heading, Text } from "@chakra-ui/react";
import SkillCarousel from "./SkillCarousel";

const Skills = () => {
  return (
    <Box id="skills" pt={20} pb={20}>
      <Box maxW="1500px" mx="auto" px={8} textAlign="center">
        <Heading fontSize={{ base: "4xl", md: "5xl" }} mb={4}>
          Skills
        </Heading>

        <Text fontSize="xl" color="gray.400">
          Technologies I work with and continue building experience in.
        </Text>
      </Box>

      <Box mt={10}>
        <SkillCarousel />
      </Box>
    </Box>
  );
};

export default Skills;
