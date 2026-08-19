import {
  Box,
  Button,
  Heading,
  HStack,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
}

const ProjectCard = ({
  title,
  description,
  technologies,
  github,
}: ProjectCardProps) => {
  return (
    <Box
      border="1px solid"
      borderColor="gray.800"
      borderRadius="xl"
      p={8}
      transition="all 0.25s ease"
      _hover={{
        transform: "translateY(-5px)",
        borderColor: "gray.600",
        boxShadow: "0 18px 45px rgba(0, 0, 0, 0.35)",
      }}
    >
      <VStack align="start" gap={4}>
        <Heading size="2xl">{title}</Heading>

        <HStack gap={2}>
          {technologies.map((technology) => (
            <Text
              key={technology}
              px={3}
              py={1}
              border="1px solid"
              borderColor="gray.700"
              borderRadius="full"
              color="gray.300"
              fontSize="sm"
            >
              {technology}
            </Text>
          ))}
        </HStack>

        <Text color="gray.400" maxW="600px">
          {description}
        </Text>
        {github && (
          <Link href={github} target="_blank" textDecoration="none">
            <Button
              variant="outline"
              borderColor="gray.600"
              color="white"
              _hover={{
                bg: "white",
                color: "black",
              }}
            >
              View on GitHub
            </Button>
          </Link>
        )}
      </VStack>
    </Box>
  );
};

export default ProjectCard;
