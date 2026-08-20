import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import "./HeroTerminal.css";
const HeroTerminal = () => {
  return (
    <Box
      bg="gray.950"
      border="1px solid"
      borderColor="gray.700"
      borderRadius="lg"
      overflow="hidden"
      boxShadow="xl"
      fontFamily="monospace"
      maxW="625px"
      w="100%"
      mx={{ base: "auto", lg: 0 }}
    >
      <HStack
        px={5}
        h="48px"
        borderBottom="1px solid"
        borderColor="gray.800"
        justify="space-between"
      >
        <HStack gap={2}>
          <Text color="gray.300" fontSize="md">
            &gt;_
          </Text>
          <Text color="gray.300" fontSize="md">
            Terminal
          </Text>
        </HStack>

        <HStack gap={0} h="100%">
          <Box
            px={5}
            h="100%"
            display="flex"
            alignItems="center"
            justifyContent="center"
            cursor="pointer"
            _hover={{ bg: "gray.700" }}
          >
            <Text fontSize="lg">─</Text>
          </Box>

          <Box
            px={5}
            h="100%"
            display="flex"
            alignItems="center"
            justifyContent="center"
            cursor="pointer"
            _hover={{ bg: "gray.700" }}
          >
            <Text fontSize="lg">□</Text>
          </Box>

          <Box
            px={5}
            h="100%"
            display="flex"
            alignItems="center"
            justifyContent="center"
            cursor="pointer"
            _hover={{ bg: "red.600" }}
          >
            <Text fontSize="lg">×</Text>
          </Box>
        </HStack>
      </HStack>

      <VStack align="start" gap={4} p={7} fontSize="lg">
        <Text color="gray.400">
          <Text as="span" color="green.300">
            $
          </Text>{" "}
          whoami
        </Text>

        <Text color="white">brandon_hite</Text>

        <Text color="gray.400">
          <Text as="span" color="green.300">
            $
          </Text>{" "}
          cat focus.txt
        </Text>

        <Text color="white">C++</Text>
        <Text color="white">Python</Text>
        <Text color="white">Software Engineering</Text>

        <Text color="gray.400">
          <Text as="span" color="green.300">
            $
          </Text>{" "}
          status
        </Text>

        <Text color="white">
          Building projects and sharpening my skills
          <Text as="span" className="terminal-cursor">
            _
          </Text>
        </Text>
      </VStack>
    </Box>
  );
};

export default HeroTerminal;
