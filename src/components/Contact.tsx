import {
  Box,
  Button,
  Heading,
  HStack,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";

const Contact = () => {
  return (
    <Box
      id="contact"
      minH="60vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={8}
      py={24}
    >
      <VStack gap={6} textAlign="center">
        <Text
          fontSize="sm"
          letterSpacing="3px"
          textTransform="uppercase"
          color="gray.500"
        >
          Get In Touch
        </Text>

        <Heading size="3xl">Let's connect.</Heading>

        <Text color="gray.400" maxW="500px" fontSize="lg">
          I'm always open to discussing software engineering opportunities,
          projects, or just connecting.
        </Text>

        <HStack gap={4} pt={3} flexWrap="wrap" justify="center">
          <Link href="mailto:YOUR_EMAIL">
            <Button>Email Me</Button>
          </Link>

          <Link href="YOUR_LINKEDIN" target="_blank">
            <Button variant="outline">LinkedIn</Button>
          </Link>

          <Link href="YOUR_GITHUB" target="_blank">
            <Button variant="outline">GitHub</Button>
          </Link>
        </HStack>
      </VStack>
    </Box>
  );
};

export default Contact;
