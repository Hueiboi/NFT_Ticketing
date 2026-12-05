import React from "react";
import { Box, Button, HStack, Text } from "@chakra-ui/react";

export function NetworkErrorMessage({ message, dismiss }) {
  return (
    <Box
      p={4}
      mb={4}
      bg="#0c0c0c"
      border="1px solid"
      borderColor="#F43F5E"
      borderRadius="12px"
    >
      <HStack justify="space-between" align="center" spacing={4}>
        <Text fontSize="sm" color="#F43F5E">
          {message}
        </Text>
        <Button
          size="xs"
          minW="32px"
          minH="32px"
          aria-label="Đóng thông báo mạng"
          variant="ghost"
          color="#acacac"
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
      </HStack>
    </Box>
  );
}
