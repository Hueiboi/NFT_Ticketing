import React from "react";
import { Box, Button, Flex, HStack, Spinner, Text } from "@chakra-ui/react";

export function WaitingForTransactionMessage({ txHash, explorerUrl }) {
  return (
    <Box
      p={{ base: 3.5, sm: 4 }}
      mb={4}
      bg="#0c0c0c"
      border="1px solid"
      borderColor="#83c3ff"
      borderRadius="12px"
    >
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify="space-between"
        align={{ base: "start", sm: "center" }}
        gap={3}
      >
        <HStack spacing={3} minW={0}>
          <Spinner size="sm" color="#83c3ff" flexShrink={0} />
          <Text fontSize="sm" color="#ffffff" wordBreak="break-all">
            Đang xử lý giao dịch:{" "}
            <Text as="span" fontFamily="mono" fontSize="xs" color="#83c3ff">
              {txHash}
            </Text>
          </Text>
        </HStack>
        {explorerUrl && (
          <Button
            as="a"
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="xs"
            h="32px"
            px={3}
            flexShrink={0}
            bg="#141414"
            color="#83c3ff"
            border="1px solid"
            borderColor="#202020"
            borderRadius="10px"
            _hover={{ borderColor: "#83c3ff" }}
          >
            Xem trên Explorer ↗
          </Button>
        )}
      </Flex>
    </Box>
  );
}
