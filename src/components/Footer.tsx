import { Box, HStack, Text } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box
      maxW="1500px"
      mx="auto"
      px={8}
      py={8}
      borderTop="1px solid"
      borderColor="gray.800"
    >
      <HStack
        justify="space-between"
        color="gray.500"
        fontSize="md"
        flexWrap="wrap"
      >
        <Text>© 2026 Brandon Hite</Text>

        <Text>Built with React + TypeScript</Text>
      </HStack>
    </Box>
  );
};

export default Footer;
