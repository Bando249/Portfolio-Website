import {
  Box,
  Button,
  HStack,
  Heading,
  Text,
  VStack,
  Grid,
} from "@chakra-ui/react";
import HeroTerminal from "./HeroTerminal";
import GitHubActivity from "./GitHubActivity";

const Hero = () => {
  return (
    <Box minH="85vh" display="flex" alignItems="center" px={8}>
      <Grid
        templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
        gap={16}
        width="100%"
        maxW="1200px"
        mx="auto"
        alignItems="center"
      >
        <Box minH="85vh" display="flex" alignItems="center" px={8}>
          <VStack align="start" gap={4} maxW="700px">
            <Text fontSize="lg" color="gray.400">
              Hi, I'm
            </Text>

            <Heading fontSize={{ base: "4xl", md: "5xl" }}>
              Brandon Hite
            </Heading>

            <Text fontSize="xl" color="gray.400">
              Software Engineer
            </Text>

            <Text fontSize="lg" color="gray.300" maxW="600px">
              I enjoy building software, solving problems, and learning how
              systems work from the inside out.
            </Text>

            <HStack gap={4} pt={3}>
              <Button>View My Work</Button>
              <Button variant="outline">GitHub</Button>
            </HStack>
          </VStack>
        </Box>
        <Box>
          <VStack align="stretch" gap={1}>
            <HeroTerminal />
            <GitHubActivity />
          </VStack>
        </Box>
      </Grid>
    </Box>
  );
};

export default Hero;
