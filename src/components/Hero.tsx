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
    <Box
      minH={{ base: "auto", lg: "90vh" }}
      display="flex"
      alignItems="center"
      px={{ base: 5, md: 8 }}
      pt={{ base: 28, lg: 0 }}
      pb={{ base: 16, lg: 0 }}
    >
      <Grid
        templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
        gap={{ base: 12, lg: 32 }}
        width="100%"
        maxW="1500px"
        mx="auto"
        alignItems="center"
      >
        <Box>
          <VStack align="start" gap={5} maxW="700px">
            <Text fontSize="xl" color="gray.400">
              Hi, I'm
            </Text>

            <Heading fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}>
              Brandon Hite
            </Heading>

            <Text fontSize={{ base: "xl", md: "2xl" }} color="gray.400">
              Software Engineer
            </Text>

            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color="gray.300"
              maxW="600px"
            >
              I enjoy building software, solving problems, and learning how
              systems work from the inside out.
            </Text>

            <HStack gap={4} pt={3} flexWrap="wrap">
              <Button asChild size={{ base: "lg", md: "xl" }}>
                <a href="#projects">View Projects</a>
              </Button>

              <Button asChild variant="outline" size={{ base: "lg", md: "xl" }}>
                <a
                  href="https://github.com/Bando249"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </Button>
            </HStack>
          </VStack>
        </Box>

        <Box w="100%">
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
