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
      minH="70vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={8}
      py={28}
    >
      <VStack gap={8} textAlign="center">
        <Text
          fontSize="md"
          letterSpacing="4px"
          textTransform="uppercase"
          color="gray.500"
        >
          Get In Touch
        </Text>

        <Heading fontSize={{ base: "4xl", md: "5xl" }}>Let's connect.</Heading>

        <Text color="gray.400" maxW="700px" fontSize="xl" lineHeight="1.8">
          I'm always open to discussing software engineering opportunities,
          projects, or just connecting.
        </Text>

        <HStack gap={5} pt={4} flexWrap="wrap" justify="center">
          <Button asChild size="lg">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=bhite249@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email Me
            </a>
          </Button>

          <Link
            href="https://www.linkedin.com/in/brandon-hite-076b15324/"
            target="_blank"
          >
            <Button size="lg" variant="outline">
              LinkedIn
            </Button>
          </Link>

          <Link href="https://github.com/Bando249" target="_blank">
            <Button size="lg" variant="outline">
              GitHub
            </Button>
          </Link>
        </HStack>
      </VStack>
    </Box>
  );
};

export default Contact;
