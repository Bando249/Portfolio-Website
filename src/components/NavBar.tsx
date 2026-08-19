import { Box, HStack, Link, Text } from "@chakra-ui/react";

const NavBar = () => {
  return (
    <Box px={8} py={4}>
      <HStack justify="space-between">
        <Text
          fontSize="xl"
          fontWeight="bold"
          bgGradient="to-r"
          gradientFrom="white"
          gradientVia="gray.300"
          gradientTo="gray.500"
          bgClip="text"
        >
          Brandon Hite
        </Text>

        <HStack gap={6}>
          <Link href="#about">About</Link>
          <Link href="#projects">Projects</Link>
          <Link href="#skills">Skills</Link>
          <Link href="#contact">Contact</Link>
        </HStack>
      </HStack>
    </Box>
  );
};

export default NavBar;
