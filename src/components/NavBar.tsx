import { Box, HStack, Link, Text } from "@chakra-ui/react";

const NavBar = () => {
  return (
    <Box px={{ base: 4, md: 8 }} py={4}>
      <HStack justify="space-between">
        <Text
          fontSize={{ base: "lg", sm: "xl", md: "3xl" }}
          fontWeight="bold"
          bgGradient="to-r"
          gradientFrom="white"
          gradientVia="gray.300"
          gradientTo="gray.500"
          bgClip="text"
          whiteSpace="nowrap"
        >
          Brandon Hite
        </Text>

        <HStack gap={{ base: 3, md: 6 }}>
          <Link href="#projects">
            <Text fontSize={{ base: "sm", md: "xl" }}>Projects</Text>
          </Link>

          <Link href="#skills">
            <Text fontSize={{ base: "sm", md: "xl" }}>Skills</Text>
          </Link>

          <Link href="#contact">
            <Text fontSize={{ base: "sm", md: "xl" }}>Contact</Text>
          </Link>
        </HStack>
      </HStack>
    </Box>
  );
};

export default NavBar;
