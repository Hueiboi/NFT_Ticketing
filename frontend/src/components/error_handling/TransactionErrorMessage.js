import React from "react";
import { Box, Button, HStack, Text } from "@chakra-ui/react";

export function TransactionErrorMessage({ message, dismiss }) {
  return (
    <Box
      p={{ base: 3.5, sm: 4 }}
      mb={4}
      bg="#0c0c0c"
      border="1px solid"
      borderColor="#F43F5E"
      borderRadius="12px"
    >
      <HStack justify="space-between" align="start" spacing={3}>
        <Text fontSize="sm" color="#F43F5E" wordBreak="break-word" flex={1}>
          Lỗi giao dịch: {String(message || "").substring(0, 180)}
        </Text>
        <Button
          size="sm"
          minW="32px"
          h="32px"
          p={0}
          variant="ghost"
          color="#acacac"
          aria-label="Đóng thông báo lỗi giao dịch"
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
