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
          aria-label="Đóng lỗi giao dịch"
          _hover={{ color: "#ffffff", bg: "#141414" }}
          onClick={dismiss}
        >
          ✕
        </Button>
      </HStack>
    </Box>
  );
}
