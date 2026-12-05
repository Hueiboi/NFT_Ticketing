import React from "react";
import { Box, Button, Flex, HStack, Text } from "@chakra-ui/react";

export function NetworkErrorMessage({ message, dismiss, action }) {
  return (
    <Box
      p={{ base: 3.5, sm: 4 }}
      mb={4}
      bg="#0c0c0c"
      border="1px solid"
      borderColor="#F43F5E"
      borderRadius="12px"
    >
      <Flex justify="space-between" align="start" gap={3}>
        <Box flex={1} minW={0}>
          <Text fontSize="sm" color="#F43F5E" wordBreak="break-word">
            {message}
          </Text>
          {action && (
            <HStack mt={3} spacing={2}>
              {action.href ? (
                <Button
                  as="a"
                  href={action.href}
                  target={action.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  size="sm"
                  h="36px"
                  px={4}
                  bg="#83c3ff"
                  color="#000000"
                  fontWeight="700"
                  borderRadius="10px"
                  _hover={{ bg: "#a2d3ff" }}
                >
                  {action.label}
                </Button>
              ) : (
                <Button
                  size="sm"
                  h="36px"
                  px={4}
                  bg="#141414"
                  color="#ffffff"
                  border="1px solid"
                  borderColor="#202020"
                  borderRadius="10px"
                  _hover={{ borderColor: "#83c3ff" }}
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              )}
            </HStack>
          )}
        </Box>
        <Button
          size="sm"
          minW="32px"
          h="32px"
          p={0}
          variant="ghost"
          color="#acacac"
          aria-label="Đóng thông báo mạng"
          _hover={{ color: "#ffffff", bg: "#141414" }}
          onClick={dismiss}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </Button>
      </Flex>
    </Box>
  );
}
